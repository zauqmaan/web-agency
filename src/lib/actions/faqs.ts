'use server'

// /dashboard/faqs mutations. Same conventions as services.ts (CLAUDE.md §4).
import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { faqSchema, toFieldErrors } from '@/lib/validation'

export interface FaqResult {
  success: boolean
  error?: string
  fieldErrors?: Record<string, string>
}

export async function createFaq(input: Record<string, unknown>): Promise<FaqResult> {
  try {
    const parsed = faqSchema.safeParse(input)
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

    const { error } = await supabase.from('faqs').insert({
      business_id: business.id,
      question: values.question,
      answer: values.answer,
    })

    if (error) {
      console.error('[createFaq] insert failed:', error.message)
      return { success: false, error: 'Something went wrong. Please try again.' }
    }

    revalidatePath('/', 'layout')

    return { success: true }
  } catch (err) {
    console.error('[createFaq] unexpected error:', err)
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}

export async function updateFaq(id: string, input: Record<string, unknown>): Promise<FaqResult> {
  try {
    const parsed = faqSchema.safeParse(input)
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
      .from('faqs')
      .update({
        question: values.question,
        answer: values.answer,
      })
      .eq('id', id)

    if (error) {
      console.error('[updateFaq] update failed:', error.message)
      return { success: false, error: 'Something went wrong. Please try again.' }
    }

    revalidatePath('/', 'layout')

    return { success: true }
  } catch (err) {
    console.error('[updateFaq] unexpected error:', err)
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}

export async function deleteFaq(id: string): Promise<FaqResult> {
  try {
    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return { success: false, error: 'You must be signed in.' }
    }

    const { error } = await supabase.from('faqs').delete().eq('id', id)

    if (error) {
      console.error('[deleteFaq] delete failed:', error.message)
      return { success: false, error: 'Something went wrong. Please try again.' }
    }

    revalidatePath('/', 'layout')

    return { success: true }
  } catch (err) {
    console.error('[deleteFaq] unexpected error:', err)
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}

/** Persists a full drag-to-reorder pass: orderedIds[i] gets sort_order = i. */
export async function reorderFaqs(orderedIds: string[]): Promise<FaqResult> {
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
      orderedIds.map((id, index) => supabase.from('faqs').update({ sort_order: index }).eq('id', id))
    )

    const failed = results.find((result) => result.error)
    if (failed?.error) {
      console.error('[reorderFaqs] update failed:', failed.error.message)
      return { success: false, error: "Couldn't save the new order. Please try again." }
    }

    revalidatePath('/', 'layout')

    return { success: true }
  } catch (err) {
    console.error('[reorderFaqs] unexpected error:', err)
    return { success: false, error: "Couldn't save the new order. Please try again." }
  }
}
