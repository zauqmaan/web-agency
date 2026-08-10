'use server'

// /dashboard/before-after mutations. Same conventions as services.ts
// (CLAUDE.md §4).
import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { beforeAfterSchema, toFieldErrors } from '@/lib/validation'

export interface BeforeAfterResult {
  success: boolean
  error?: string
  fieldErrors?: Record<string, string>
}

export async function createBeforeAfter(
  input: Record<string, unknown>
): Promise<BeforeAfterResult> {
  try {
    const parsed = beforeAfterSchema.safeParse(input)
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

    const { error } = await supabase.from('before_afters').insert({
      business_id: business.id,
      before_image_url: values.before_image_url,
      after_image_url: values.after_image_url,
      title: values.title || null,
      description: values.description || null,
    })

    if (error) {
      console.error('[createBeforeAfter] insert failed:', error.message)
      return { success: false, error: 'Something went wrong. Please try again.' }
    }

    revalidatePath('/', 'layout')

    return { success: true }
  } catch (err) {
    console.error('[createBeforeAfter] unexpected error:', err)
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}

export async function updateBeforeAfter(
  id: string,
  input: Record<string, unknown>
): Promise<BeforeAfterResult> {
  try {
    const parsed = beforeAfterSchema.safeParse(input)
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
      .from('before_afters')
      .update({
        before_image_url: values.before_image_url,
        after_image_url: values.after_image_url,
        title: values.title || null,
        description: values.description || null,
      })
      .eq('id', id)

    if (error) {
      console.error('[updateBeforeAfter] update failed:', error.message)
      return { success: false, error: 'Something went wrong. Please try again.' }
    }

    revalidatePath('/', 'layout')

    return { success: true }
  } catch (err) {
    console.error('[updateBeforeAfter] unexpected error:', err)
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}

export async function deleteBeforeAfter(id: string): Promise<BeforeAfterResult> {
  try {
    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return { success: false, error: 'You must be signed in.' }
    }

    const { error } = await supabase.from('before_afters').delete().eq('id', id)

    if (error) {
      console.error('[deleteBeforeAfter] delete failed:', error.message)
      return { success: false, error: 'Something went wrong. Please try again.' }
    }

    revalidatePath('/', 'layout')

    return { success: true }
  } catch (err) {
    console.error('[deleteBeforeAfter] unexpected error:', err)
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}

/** Persists a full drag-to-reorder pass: orderedIds[i] gets sort_order = i. */
export async function reorderBeforeAfters(orderedIds: string[]): Promise<BeforeAfterResult> {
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
        supabase.from('before_afters').update({ sort_order: index }).eq('id', id)
      )
    )

    const failed = results.find((result) => result.error)
    if (failed?.error) {
      console.error('[reorderBeforeAfters] update failed:', failed.error.message)
      return { success: false, error: "Couldn't save the new order. Please try again." }
    }

    revalidatePath('/', 'layout')

    return { success: true }
  } catch (err) {
    console.error('[reorderBeforeAfters] unexpected error:', err)
    return { success: false, error: "Couldn't save the new order. Please try again." }
  }
}
