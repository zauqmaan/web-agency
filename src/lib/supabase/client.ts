import { createBrowserClient } from '@supabase/ssr'

/**
 * Supabase client for Client Components.
 *
 * Uses the publishable key, which is safe to ship to the browser — it is
 * constrained by Row Level Security. The service-role key must never appear
 * here; see src/lib/supabase/admin.ts.
 */
export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

  if (!url || !key) {
    throw new Error(
      'Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY. ' +
        'Copy .env.example to .env.local and fill them in.'
    )
  }

  return createBrowserClient(url, key)
}
