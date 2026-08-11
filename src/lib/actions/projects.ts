'use server'

// /dashboard/projects mutations. Same conventions as services.ts: typed
// result, server-side Zod re-validation, an explicit auth.getUser() check even
// though RLS ("auth all projects") already gates the write, and a try/catch
// that never throws to the client (CLAUDE.md §4).
import { revalidatePath } from 'next/cache'
import type { z } from 'zod'
import { createClient } from '@/lib/supabase/server'
import { buildProjectSchema, normalizeSocialUrl, toFieldErrors } from '@/lib/validation'

export interface ProjectResult {
  success: boolean
  error?: string
  fieldErrors?: Record<string, string>
}

/** Postgres SQLSTATE for a unique-constraint violation. projects has exactly
 *  one unique constraint (business_id, slug), so any 23505 here is that one. */
const UNIQUE_VIOLATION = '23505'

function isSlugConflict(error: { code?: string }): boolean {
  return error.code === UNIQUE_VIOLATION
}

const SLUG_CONFLICT_MESSAGE = 'That slug is already in use. Please choose a different one.'

type ProjectValues = z.infer<ReturnType<typeof buildProjectSchema>>

/**
 * The columns shared by insert and update, so the two can't drift apart — the
 * failure mode that drift produces is a field that saves when you add a
 * project but silently doesn't when you edit one.
 *
 * Empty strings become NULL throughout, and both JSONB arrays are stored as
 * [] rather than NULL when empty so a consumer never has to distinguish "no
 * images" from "images not set".
 */
function projectColumns(values: ProjectValues) {
  return {
    title: values.title,
    slug: values.slug,
    category: values.category || null,
    client_name: values.client_name || null,
    location: values.location || null,
    completed_on: values.completed_on || null,
    description: values.description || null,
    long_description: values.long_description || null,
    cover_image_url: values.cover_image_url || null,
    cover_image_alt: values.cover_image_alt || null,
    images: values.images,
    service_ids: values.service_ids,
    // normalizeSocialUrl despite the name — it turns "example.com/work" into
    // "https://example.com/work", which is what optionalLinkUrl accepted.
    project_url: values.project_url ? normalizeSocialUrl(values.project_url) : null,
    is_published: values.is_published,
  }
}

export async function createProject(input: Record<string, unknown>): Promise<ProjectResult> {
  try {
    // No currentSlug to grandfather — a brand-new project always validates the
    // strict slug format.
    const parsed = buildProjectSchema().safeParse(input)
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

    const { error } = await supabase
      .from('projects')
      .insert({ business_id: business.id, ...projectColumns(values) })

    if (error) {
      if (isSlugConflict(error)) {
        return { success: false, fieldErrors: { slug: SLUG_CONFLICT_MESSAGE } }
      }
      console.error('[createProject] insert failed:', error.message)
      return { success: false, error: 'Something went wrong. Please try again.' }
    }

    // Projects appear on the homepage, /projects and /projects/[slug] —
    // revalidate everything rather than tracking each consumer. sitemap.ts is
    // a separate route outside the (site) layout tree, so it needs its own
    // explicit revalidation to pick up the new slug.
    revalidatePath('/', 'layout')
    revalidatePath('/sitemap.xml')

    return { success: true }
  } catch (err) {
    console.error('[createProject] unexpected error:', err)
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}

export async function updateProject(
  id: string,
  input: Record<string, unknown>
): Promise<ProjectResult> {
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
      .from('projects')
      .select('slug')
      .eq('id', id)
      .maybeSingle<{ slug: string }>()

    const parsed = buildProjectSchema(existing?.slug).safeParse(input)
    if (!parsed.success) {
      return { success: false, fieldErrors: toFieldErrors(parsed.error) }
    }
    const values = parsed.data

    const { error } = await supabase
      .from('projects')
      .update(projectColumns(values))
      .eq('id', id)

    if (error) {
      if (isSlugConflict(error)) {
        return { success: false, fieldErrors: { slug: SLUG_CONFLICT_MESSAGE } }
      }
      console.error('[updateProject] update failed:', error.message)
      return { success: false, error: 'Something went wrong. Please try again.' }
    }

    // sitemap.ts is outside the (site) layout tree — see createProject.
    revalidatePath('/', 'layout')
    revalidatePath('/sitemap.xml')

    return { success: true }
  } catch (err) {
    console.error('[updateProject] unexpected error:', err)
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}

export async function deleteProject(id: string): Promise<ProjectResult> {
  try {
    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return { success: false, error: 'You must be signed in.' }
    }

    const { error } = await supabase.from('projects').delete().eq('id', id)

    if (error) {
      console.error('[deleteProject] delete failed:', error.message)
      return { success: false, error: 'Something went wrong. Please try again.' }
    }

    // sitemap.ts is outside the (site) layout tree — see createProject.
    revalidatePath('/', 'layout')
    revalidatePath('/sitemap.xml')

    return { success: true }
  } catch (err) {
    console.error('[deleteProject] unexpected error:', err)
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}

/**
 * Persists a full drag-to-reorder pass: orderedIds[i] gets sort_order = i.
 * Called by SortableList's onReorder, which rolls the list back on any thrown
 * error — so a partial failure below is surfaced by rejecting, not returning.
 */
export async function reorderProjects(orderedIds: string[]): Promise<ProjectResult> {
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
        supabase.from('projects').update({ sort_order: index }).eq('id', id)
      )
    )

    const failed = results.find((result) => result.error)
    if (failed?.error) {
      console.error('[reorderProjects] update failed:', failed.error.message)
      return { success: false, error: "Couldn't save the new order. Please try again." }
    }

    revalidatePath('/', 'layout')

    return { success: true }
  } catch (err) {
    console.error('[reorderProjects] unexpected error:', err)
    return { success: false, error: "Couldn't save the new order. Please try again." }
  }
}
