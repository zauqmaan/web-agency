'use server'

// /dashboard/gallery mutations. Same conventions as services.ts (CLAUDE.md
// §4), except create: the dashboard uploads several images at once, so it's
// a single bulk insert rather than one row at a time — see createGalleryItems.
import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { galleryItemSchema, galleryBatchSchema, toFieldErrors } from '@/lib/validation'

export interface GalleryResult {
  success: boolean
  error?: string
  fieldErrors?: Record<string, string>
}

/** New rows are appended after whatever already has the highest sort_order,
 *  so a batch upload lands at the end of the list instead of every item
 *  defaulting to the same position. */
async function nextSortOrder(
  supabase: Awaited<ReturnType<typeof createClient>>
): Promise<number> {
  const { data } = await supabase
    .from('gallery')
    .select('sort_order')
    .order('sort_order', { ascending: false })
    .limit(1)
    .maybeSingle<{ sort_order: number | null }>()
  return (data?.sort_order ?? -1) + 1
}

export async function createGalleryItems(input: Record<string, unknown>): Promise<GalleryResult> {
  try {
    const parsed = galleryBatchSchema.safeParse(input)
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

    const startOrder = await nextSortOrder(supabase)

    const { error } = await supabase.from('gallery').insert(
      values.items.map((item, index) => ({
        business_id: business.id,
        image_url: item.image_url,
        alt_text: item.alt_text,
        category: values.category || null,
        sort_order: startOrder + index,
      }))
    )

    if (error) {
      console.error('[createGalleryItems] insert failed:', error.message)
      return { success: false, error: 'Something went wrong. Please try again.' }
    }

    revalidatePath('/', 'layout')

    return { success: true }
  } catch (err) {
    console.error('[createGalleryItems] unexpected error:', err)
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}

export async function updateGalleryItem(
  id: string,
  input: Record<string, unknown>
): Promise<GalleryResult> {
  try {
    const parsed = galleryItemSchema.safeParse(input)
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

    const { error } = await supabase
      .from('gallery')
      .update({
        image_url: values.image_url,
        alt_text: values.alt_text,
        category: values.category || null,
      })
      .eq('id', id)

    if (error) {
      console.error('[updateGalleryItem] update failed:', error.message)
      return { success: false, error: 'Something went wrong. Please try again.' }
    }

    revalidatePath('/', 'layout')

    return { success: true }
  } catch (err) {
    console.error('[updateGalleryItem] unexpected error:', err)
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}

export async function deleteGalleryItem(id: string): Promise<GalleryResult> {
  try {
    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return { success: false, error: 'You must be signed in.' }
    }

    const { error } = await supabase.from('gallery').delete().eq('id', id)

    if (error) {
      console.error('[deleteGalleryItem] delete failed:', error.message)
      return { success: false, error: 'Something went wrong. Please try again.' }
    }

    revalidatePath('/', 'layout')

    return { success: true }
  } catch (err) {
    console.error('[deleteGalleryItem] unexpected error:', err)
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}

/** Persists a full drag-to-reorder pass: orderedIds[i] gets sort_order = i. */
export async function reorderGallery(orderedIds: string[]): Promise<GalleryResult> {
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
        supabase.from('gallery').update({ sort_order: index }).eq('id', id)
      )
    )

    const failed = results.find((result) => result.error)
    if (failed?.error) {
      console.error('[reorderGallery] update failed:', failed.error.message)
      return { success: false, error: "Couldn't save the new order. Please try again." }
    }

    revalidatePath('/', 'layout')

    return { success: true }
  } catch (err) {
    console.error('[reorderGallery] unexpected error:', err)
    return { success: false, error: "Couldn't save the new order. Please try again." }
  }
}
