'use server'

// Dashboard email/password auth. Mirrors src/lib/actions/forms.ts: typed
// result, server-side Zod re-validation, and a try/catch that never throws to
// the client (CLAUDE.md §4).
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { loginSchema, toFieldErrors } from '@/lib/validation'

export interface LoginResult {
  success: boolean
  /** A general, user-safe message. Never echoes the raw Supabase auth error. */
  error?: string
  fieldErrors?: Record<string, string>
}

/**
 * Sign in and load the matching `profiles` row.
 *
 * No redirect() here — it throws NEXT_REDIRECT internally, which the
 * try/catch below would swallow. The caller (LoginForm) redirects on
 * `success: true` instead.
 */
export async function login(email: string, password: string): Promise<LoginResult> {
  try {
    const parsed = loginSchema.safeParse({ email, password })
    if (!parsed.success) {
      return { success: false, fieldErrors: toFieldErrors(parsed.error) }
    }

    const supabase = await createClient()

    const { data, error } = await supabase.auth.signInWithPassword(parsed.data)
    if (error || !data.user) {
      console.error('[login] signInWithPassword failed:', error?.message)
      return { success: false, error: 'Invalid email or password.' }
    }

    // Every dashboard user needs a provisioned profiles row (business_id,
    // role) — an auth user without one has no dashboard access to grant.
    const { data: profile } = await supabase
      .from('profiles')
      .select('id')
      .eq('id', data.user.id)
      .maybeSingle()

    if (!profile) {
      await supabase.auth.signOut()
      return { success: false, error: 'No dashboard access is configured for this account.' }
    }

    return { success: true }
  } catch (err) {
    console.error('[login] unexpected error:', err)
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}

export async function logout(): Promise<void> {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/dashboard/login')
}
