// SERVER-ONLY. This client uses the service-role key, which bypasses Row Level
// Security entirely — it can read and write every row in every table, including
// form_submissions. Never import it from a Client Component (CLAUDE.md §6).
import 'server-only'
import { createClient as createSupabaseClient } from '@supabase/supabase-js'

// `server-only` fails the build if this module reaches a client bundle. This
// guard is the belt to that braces: if it is ever bypassed (a bundler quirk, a
// stray dynamic import), fail loudly at runtime rather than leak the key.
if (typeof window !== 'undefined') {
  throw new Error(
    'src/lib/supabase/admin.ts was imported in the browser. The service-role key ' +
      'must never reach a client bundle. Use src/lib/supabase/client.ts instead.'
  )
}

/**
 * Service-role Supabase client, for privileged server work only: provisioning
 * profile rows, reading form submissions, admin scripts.
 *
 * Built on demand rather than at module load so a missing env var surfaces at
 * the call site instead of failing `next build`. No cookies and no session —
 * this client never acts on behalf of a user.
 */
export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url || !serviceRoleKey) {
    throw new Error(
      'Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY. ' +
        'SUPABASE_SERVICE_ROLE_KEY is server-only — never prefix it with NEXT_PUBLIC_.'
    )
  }

  return createSupabaseClient(url, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  })
}
