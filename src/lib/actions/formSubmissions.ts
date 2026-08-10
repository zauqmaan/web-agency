'use server'

// /dashboard/forms mutations. Kept separate from actions/forms.ts, which owns
// the public, unauthenticated submission pipeline (submitForm) — a different
// trust boundary from these authenticated dashboard mutations, and worth
// keeping visibly apart rather than growing one file that mixes both.
import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { requireSessionProfile } from '@/lib/auth'

export interface FormSubmissionResult {
  success: boolean
  error?: string
}

export async function markFormSubmissionRead(
  id: string,
  isRead: boolean
): Promise<FormSubmissionResult> {
  try {
    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return { success: false, error: 'You must be signed in.' }
    }

    const { error } = await supabase
      .from('form_submissions')
      .update({ is_read: isRead })
      .eq('id', id)

    if (error) {
      console.error('[markFormSubmissionRead] update failed:', error.message)
      return { success: false, error: 'Something went wrong. Please try again.' }
    }

    revalidatePath('/dashboard/forms')

    return { success: true }
  } catch (err) {
    console.error('[markFormSubmissionRead] unexpected error:', err)
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}

/**
 * form_submissions deliberately has no DELETE policy for any role (see
 * supabase/policies.sql) — a considered choice to make the table hard to
 * empty by accident. Deleting from the dashboard therefore goes through the
 * service-role admin client instead of the normal RLS-scoped one, with
 * requireSessionProfile() as the sole gate. That call is made *outside* the
 * try/catch below: it redirects (throws Next's internal NEXT_REDIRECT) when
 * there's no valid session, and catching it here would silently swallow the
 * redirect instead of letting it navigate to login.
 */
export async function deleteFormSubmission(id: string): Promise<FormSubmissionResult> {
  await requireSessionProfile('/dashboard/forms')

  try {
    const supabase = createAdminClient()

    const { error } = await supabase.from('form_submissions').delete().eq('id', id)

    if (error) {
      console.error('[deleteFormSubmission] delete failed:', error.message)
      return { success: false, error: 'Something went wrong. Please try again.' }
    }

    revalidatePath('/dashboard/forms')

    return { success: true }
  } catch (err) {
    console.error('[deleteFormSubmission] unexpected error:', err)
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}
