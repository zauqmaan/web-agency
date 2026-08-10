'use server'

// /dashboard/testimonials mutations. Same conventions as services.ts: typed
// result, server-side Zod re-validation, an explicit auth.getUser() check
// even though RLS ("auth all testimonials") already gates the write, and a
// try/catch that never throws to the client (CLAUDE.md §4).
import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { testimonialSchema, toFieldErrors } from '@/lib/validation'

export interface TestimonialResult {
  success: boolean
  error?: string
  fieldErrors?: Record<string, string>
}

export async function createTestimonial(input: Record<string, unknown>): Promise<TestimonialResult> {
  try {
    const parsed = testimonialSchema.safeParse(input)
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

    const { error } = await supabase.from('testimonials').insert({
      business_id: business.id,
      name: values.name,
      // 0 is the form's "unset" state — never a real rating, converted back
      // to null right before the write.
      rating: values.rating === 0 ? null : values.rating,
      text: values.text,
      image_url: values.image_url || null,
      service: values.service || null,
      featured: values.featured,
    })

    if (error) {
      console.error('[createTestimonial] insert failed:', error.message)
      return { success: false, error: 'Something went wrong. Please try again.' }
    }

    revalidatePath('/', 'layout')

    return { success: true }
  } catch (err) {
    console.error('[createTestimonial] unexpected error:', err)
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}

export async function updateTestimonial(
  id: string,
  input: Record<string, unknown>
): Promise<TestimonialResult> {
  try {
    const parsed = testimonialSchema.safeParse(input)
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
      .from('testimonials')
      .update({
        name: values.name,
        // 0 is the form's "unset" state — never a real rating, converted back
      // to null right before the write.
      rating: values.rating === 0 ? null : values.rating,
        text: values.text,
        image_url: values.image_url || null,
        service: values.service || null,
        featured: values.featured,
      })
      .eq('id', id)

    if (error) {
      console.error('[updateTestimonial] update failed:', error.message)
      return { success: false, error: 'Something went wrong. Please try again.' }
    }

    revalidatePath('/', 'layout')

    return { success: true }
  } catch (err) {
    console.error('[updateTestimonial] unexpected error:', err)
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}

export async function deleteTestimonial(id: string): Promise<TestimonialResult> {
  try {
    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return { success: false, error: 'You must be signed in.' }
    }

    const { error } = await supabase.from('testimonials').delete().eq('id', id)

    if (error) {
      console.error('[deleteTestimonial] delete failed:', error.message)
      return { success: false, error: 'Something went wrong. Please try again.' }
    }

    revalidatePath('/', 'layout')

    return { success: true }
  } catch (err) {
    console.error('[deleteTestimonial] unexpected error:', err)
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}

/** Persists a full drag-to-reorder pass: orderedIds[i] gets sort_order = i. */
export async function reorderTestimonials(orderedIds: string[]): Promise<TestimonialResult> {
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
        supabase.from('testimonials').update({ sort_order: index }).eq('id', id)
      )
    )

    const failed = results.find((result) => result.error)
    if (failed?.error) {
      console.error('[reorderTestimonials] update failed:', failed.error.message)
      return { success: false, error: "Couldn't save the new order. Please try again." }
    }

    revalidatePath('/', 'layout')

    return { success: true }
  } catch (err) {
    console.error('[reorderTestimonials] unexpected error:', err)
    return { success: false, error: "Couldn't save the new order. Please try again." }
  }
}
