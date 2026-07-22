import { cookies } from 'next/headers'
import { createServerClient } from '@supabase/ssr'
import { createClient as createSupabaseClient } from '@supabase/supabase-js'
import type { BusinessBranding } from '@/lib/colors'
import type { SiteData } from '@/types/template'
import type {
  Business,
  Service,
  Testimonial,
  Team,
  GalleryItem,
  Faq,
  BeforeAfter,
  Stat,
  ProcessStep,
  Feature,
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

/**
 * Fetch the brand colours for this deployment, for the root layout.
 *
 * A separate, cookie-less read on purpose. createClient() above calls cookies(),
 * which opts every route into dynamic rendering — and the root layout runs on
 * every route. Reading colours without touching cookies keeps the public pages
 * statically prerendered, which is what the Lighthouse ≥90 bar in CLAUDE.md §8
 * depends on. The trade-off is that a colour change reaches the site through
 * revalidatePath('/', 'layout') from the dashboard, not on the next request.
 *
 * Never throws. Missing env vars or a failed query resolve to null, and
 * resolveColors() falls back to the template palette — a misconfigured or
 * briefly unreachable Supabase must not take down every page of the site.
 */
export async function getBusinessBranding(): Promise<BusinessBranding | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

  if (!url || !key) {
    console.warn(
      '[getBusinessBranding] Supabase env vars missing — falling back to template colours.'
    )
    return null
  }

  try {
    // No cookies and no session: brand colours are public data, readable with
    // the publishable key under the public-read RLS policy on `business`.
    const supabase = createSupabaseClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    })

    const { data, error } = await supabase
      .from('business')
      .select('primary_color, secondary_color, accent_color, background_color, text_color')
      .limit(1)
      .maybeSingle<BusinessBranding>()

    if (error) {
      console.error('[getBusinessBranding] query failed:', error.message)
      return null
    }

    return data ?? null
  } catch (err) {
    console.error('[getBusinessBranding] threw:', err)
    return null
  }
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

  const [
    business,
    services,
    testimonials,
    team,
    gallery,
    faqs,
    before_afters,
    stats,
    process_steps,
    features,
  ] =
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
      safeList<Stat>(
        supabase.from('stats').select('*').order('sort_order', bySortOrder),
        'stats'
      ),
      safeList<ProcessStep>(
        supabase.from('process_steps').select('*').order('sort_order', bySortOrder),
        'process_steps'
      ),
      safeList<Feature>(
        supabase.from('features').select('*').order('sort_order', bySortOrder),
        'features'
      ),
    ])

  return {
    business,
    services,
    testimonials,
    team,
    gallery,
    faqs,
    before_afters,
    stats,
    process_steps,
    features,
  }
}
