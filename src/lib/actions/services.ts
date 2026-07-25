'use server'

// /dashboard/services mutations. Same conventions as business.ts and
// settings.ts: typed result, server-side Zod re-validation, an explicit
// auth.getUser() check even though RLS ("auth all services") already gates
// the write, and a try/catch that never throws to the client (CLAUDE.md §4).
import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { buildServiceSchema, toFieldErrors } from '@/lib/validation'

export interface ServiceResult {
  success: boolean
  error?: string
  fieldErrors?: Record<string, string>
}

/** Postgres SQLSTATE for a unique-constraint violation. services has exactly
 *  one unique constraint (business_id, slug), so any 23505 here is that one. */
const UNIQUE_VIOLATION = '23505'

function isSlugConflict(error: { code?: string }): boolean {
  return error.code === UNIQUE_VIOLATION
}

const SLUG_CONFLICT_MESSAGE = 'That slug is already in use. Please choose a different one.'

export async function createService(input: Record<string, unknown>): Promise<ServiceResult> {
  try {
    // No currentSlug to grandfather — a brand-new service always validates
    // the strict slug format.
    const parsed = buildServiceSchema().safeParse(input)
    if (!parsed.success) {
      return { success: false, fieldErrors: toFieldErrors(parsed.error) }
    }
    const values = parsed.data

    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return { success: false, error: 'You must be signed in.' }
    }

    const { data: business } = await supabase
      .from('business')
      .select('id')
      .limit(1)
      .maybeSingle<{ id: string }>()
    if (!business) {
      return { success: false, error: 'No business record found.' }
    }

    const { error } = await supabase.from('services').insert({
      business_id: business.id,
      title: values.title,
      slug: values.slug,
      description: values.description || null,
      long_description: values.long_description || null,
      price: values.price || null,
      price_numeric: values.price_numeric.trim() === '' ? null : Number(values.price_numeric),
      duration: values.duration || null,
      category: values.category || null,
      image_url: values.image_url || null,
      featured: values.featured,
      is_published: values.is_published,
    })

    if (error) {
      if (isSlugConflict(error)) {
        return { success: false, fieldErrors: { slug: SLUG_CONFLICT_MESSAGE } }
      }
      console.error('[createService] insert failed:', error.message)
      return { success: false, error: 'Something went wrong. Please try again.' }
    }

    // Services appear on the homepage, /services and /services/[slug] —
    // revalidate everything rather than tracking each consumer. sitemap.ts is
    // a separate route outside the (site) layout tree, so it needs its own
    // explicit revalidation to pick up the new slug.
    revalidatePath('/', 'layout')
    revalidatePath('/sitemap.xml')

    return { success: true }
  } catch (err) {
    console.error('[createService] unexpected error:', err)
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}

export async function updateService(
  id: string,
  input: Record<string, unknown>
): Promise<ServiceResult> {
  try {
    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return { success: false, error: 'You must be signed in.' }
    }

    // Fetched before validating: the schema needs this row's current slug to
    // grandfather it in if it predates the strict format (see validation.ts).
    const { data: existing } = await supabase
      .from('services')
      .select('slug')
      .eq('id', id)
      .maybeSingle<{ slug: string }>()

    const parsed = buildServiceSchema(existing?.slug).safeParse(input)
    if (!parsed.success) {
      return { success: false, fieldErrors: toFieldErrors(parsed.error) }
    }
    const values = parsed.data

    const { error } = await supabase
      .from('services')
      .update({
        title: values.title,
        slug: values.slug,
        description: values.description || null,
        long_description: values.long_description || null,
        price: values.price || null,
        price_numeric: values.price_numeric.trim() === '' ? null : Number(values.price_numeric),
        duration: values.duration || null,
        category: values.category || null,
        image_url: values.image_url || null,
        featured: values.featured,
        is_published: values.is_published,
      })
      .eq('id', id)

    if (error) {
      if (isSlugConflict(error)) {
        return { success: false, fieldErrors: { slug: SLUG_CONFLICT_MESSAGE } }
      }
      console.error('[updateService] update failed:', error.message)
      return { success: false, error: 'Something went wrong. Please try again.' }
    }

    // sitemap.ts is outside the (site) layout tree — see createService.
    revalidatePath('/', 'layout')
    revalidatePath('/sitemap.xml')

    return { success: true }
  } catch (err) {
    console.error('[updateService] unexpected error:', err)
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}

export async function deleteService(id: string): Promise<ServiceResult> {
  try {
    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return { success: false, error: 'You must be signed in.' }
    }

    const { error } = await supabase.from('services').delete().eq('id', id)

    if (error) {
      console.error('[deleteService] delete failed:', error.message)
      return { success: false, error: 'Something went wrong. Please try again.' }
    }

    // sitemap.ts is outside the (site) layout tree — see createService.
    revalidatePath('/', 'layout')
    revalidatePath('/sitemap.xml')

    return { success: true }
  } catch (err) {
    console.error('[deleteService] unexpected error:', err)
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}

/**
 * Persists a full drag-to-reorder pass: orderedIds[i] gets sort_order = i.
 * Called by SortableList's onReorder, which rolls the list back on any thrown
 * error — so a partial failure below is surfaced by rejecting, not returning.
 */
export async function reorderServices(orderedIds: string[]): Promise<ServiceResult> {
  try {
    if (orderedIds.length === 0) {
      return { success: true }
    }

    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return { success: false, error: 'You must be signed in.' }
    }

    const results = await Promise.all(
      orderedIds.map((id, index) =>
        supabase.from('services').update({ sort_order: index }).eq('id', id)
      )
    )

    const failed = results.find((result) => result.error)
    if (failed?.error) {
      console.error('[reorderServices] update failed:', failed.error.message)
      return { success: false, error: "Couldn't save the new order. Please try again." }
    }

    revalidatePath('/', 'layout')

    return { success: true }
  } catch (err) {
    console.error('[reorderServices] unexpected error:', err)
    return { success: false, error: "Couldn't save the new order. Please try again." }
  }
}
