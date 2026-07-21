import { cookies } from 'next/headers'
import { createServerClient } from '@supabase/ssr'
import type { SiteData } from '@/types/template'
import type {
  Business,
  Service,
  Testimonial,
  Team,
  GalleryItem,
  Faq,
  BeforeAfter,
} from '@/types/database'

/**
 * Supabase client for Server Components, Server Actions and Route Handlers.
 *
 * Next 16: cookies() is async and must be awaited (CLAUDE.md §7).
 */
export async function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

  if (!url || !key) {
    throw new Error(
      'Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY. ' +
        'Copy .env.example to .env.local and fill them in.'
    )
  }

  const cookieStore = await cookies()

  return createServerClient(url, key, {
    cookies: {
      getAll() {
        return cookieStore.getAll()
      },
      // @supabase/ssr v0.12 passes a second argument: response headers that
      // stop a CDN caching a response carrying auth cookies. Server Components
      // can set neither cookies nor headers, so both are best-effort here and
      // the throw is swallowed. Once auth exists, a proxy.ts (Next 16's renamed
      // middleware) must apply these on every request for session refresh to
      // work — and it must apply `headers` too, or one user's session token can
      // be cached and served to another.
      setAll(cookiesToSet, headers) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options)
          }
          void headers
        } catch {
          // Called from a Server Component — nothing to do.
        }
      },
    },
  })
}

/** Minimal shape of an awaited PostgREST query, enough to guard on. */
type QueryResult<T> = { data: T | null; error: { message: string } | null }

/** Resolve a list query to rows, or [] on any failure. Never throws. */
async function safeList<T>(
  query: PromiseLike<QueryResult<T[]>>,
  label: string
): Promise<T[]> {
  try {
    const { data, error } = await query
    if (error) {
      console.error(`[getBusinessData] ${label} failed:`, error.message)
      return []
    }
    return data ?? []
  } catch (err) {
    console.error(`[getBusinessData] ${label} threw:`, err)
    return []
  }
}

/** Resolve a single-row query, or null on any failure. Never throws. */
async function safeOne<T>(
  query: PromiseLike<QueryResult<T>>,
  label: string
): Promise<T | null> {
  try {
    const { data, error } = await query
    if (error) {
      console.error(`[getBusinessData] ${label} failed:`, error.message)
      return null
    }
    return data ?? null
  } catch (err) {
    console.error(`[getBusinessData] ${label} threw:`, err)
    return null
  }
}

/**
 * Fetch everything the public site renders, in one round trip.
 *
 * No business_id filter: one Supabase project holds exactly one business
 * (CLAUDE.md §1), so every row in every table belongs to it. Queries are not
 * filtered on is_published either — RLS already hides unpublished rows from
 * the anon key, and a logged-in editor is meant to see drafts.
 *
 * A failing query degrades to [] (or null for business) rather than taking the
 * whole page down. Check the server console if a section renders empty.
 */
export async function getBusinessData(): Promise<SiteData> {
  const supabase = await createClient()
  const bySortOrder = { ascending: true } as const

  const [business, services, testimonials, team, gallery, faqs, before_afters] =
    await Promise.all([
      safeOne<Business>(
        supabase.from('business').select('*').limit(1).maybeSingle(),
        'business'
      ),
      safeList<Service>(
        supabase.from('services').select('*').order('sort_order', bySortOrder),
        'services'
      ),
      safeList<Testimonial>(
        supabase.from('testimonials').select('*').order('sort_order', bySortOrder),
        'testimonials'
      ),
      safeList<Team>(
        supabase.from('team').select('*').order('sort_order', bySortOrder),
        'team'
      ),
      safeList<GalleryItem>(
        supabase.from('gallery').select('*').order('sort_order', bySortOrder),
        'gallery'
      ),
      safeList<Faq>(
        supabase.from('faqs').select('*').order('sort_order', bySortOrder),
        'faqs'
      ),
      safeList<BeforeAfter>(
        supabase.from('before_afters').select('*').order('sort_order', bySortOrder),
        'before_afters'
      ),
    ])

  return { business, services, testimonials, team, gallery, faqs, before_afters }
}
