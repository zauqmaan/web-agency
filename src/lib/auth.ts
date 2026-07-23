import 'server-only'

// Second, independent auth layer for the dashboard — never rely on proxy.ts
// alone (CLAUDE.md §6). Called from src/app/dashboard/(protected)/layout.tsx.
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import type { Profile } from '@/types/database'

export interface SessionProfile {
  userId: string
  email: string | null
  profile: Profile
}

/**
 * Require a signed-in user with a provisioned `profiles` row, or redirect to
 * login (preserving `returnTo` so the user lands back where they started).
 *
 * Uses auth.getUser(), not auth.getSession() — getUser() revalidates the JWT
 * against the Supabase auth server instead of trusting a cookie that could be
 * stale or tampered, which matters for a server-side authority check.
 */
export async function requireSessionProfile(returnTo: string): Promise<SessionProfile> {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect(`/dashboard/login?returnTo=${encodeURIComponent(returnTo)}`)
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('id, business_id, full_name, role, created_at')
    .eq('id', user.id)
    .maybeSingle<Profile>()

  if (!profile) {
    redirect(`/dashboard/login?returnTo=${encodeURIComponent(returnTo)}&error=no-profile`)
  }

  return { userId: user.id, email: user.email ?? null, profile }
}
