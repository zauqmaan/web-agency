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
  SeoSettings,
  FormSubmission,
  Post,
  Project,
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

/**
 * A cookie-less anon client for public reads that must not opt a route into
 * dynamic rendering. Same reasoning as getBusinessBranding(): touching cookies()
 * makes every consumer dynamic, and the site shell (Header/Footer, metadata) has
 * to stay statically prerenderable for the Lighthouse bar in CLAUDE.md §8.
 *
 * Returns null — rather than throwing — when env vars are missing, so a
 * misconfigured deployment degrades to an empty shell instead of a 500.
 */
function createPublicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

  if (!url || !key) return null

  return createSupabaseClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
}

/**
 * Fetch the full business row for the site shell (Header logo/nav, Footer
 * contact/socials/hours), cookie-less so the (site) layout stays static.
 *
 * Never throws: missing env vars or a failed query resolve to null, and the
 * shell renders its no-business fallback rather than taking the site down.
 */
export async function getBusinessProfile(): Promise<Business | null> {
  const supabase = createPublicClient()
  if (!supabase) {
    console.warn('[getBusinessProfile] Supabase env vars missing — rendering empty shell.')
    return null
  }

  try {
    const { data, error } = await supabase
      .from('business')
      .select('*')
      .limit(1)
      .maybeSingle<Business>()

    if (error) {
      console.error('[getBusinessProfile] query failed:', error.message)
      return null
    }

    return data ?? null
  } catch (err) {
    console.error('[getBusinessProfile] threw:', err)
    return null
  }
}

/**
 * Fetch the SEO settings row for generateMetadata, cookie-less so pages that
 * only read metadata stay static. Never throws; null falls back to template
 * SEO defaults in buildHomeMetadata().
 */
export async function getSeoSettings(): Promise<SeoSettings | null> {
  const supabase = createPublicClient()
  if (!supabase) return null

  try {
    const { data, error } = await supabase
      .from('seo_settings')
      .select('*')
      .limit(1)
      .maybeSingle<SeoSettings>()

    if (error) {
      console.error('[getSeoSettings] query failed:', error.message)
      return null
    }

    return data ?? null
  } catch (err) {
    console.error('[getSeoSettings] threw:', err)
    return null
  }
}

/* ── Public blog reads ────────────────────────────────────────────────────
 * All four use createPublicClient (anon key), not the cookie-aware client:
 * under anon RLS only is_published rows are visible, so "what the public
 * sees" is enforced by the database rather than by a filter this code could
 * forget. It also means an admin browsing the live site sees the published
 * site, not their own drafts leaking into it.
 *
 * published_at is a display/ordering date, NOT a gate — a future-dated post
 * with is_published = true is live. The dashboard's Published checkbox is the
 * single source of truth for visibility; see resolvePublishedAt in
 * lib/actions/posts.ts. */

/** Page size for /blog. Also the LIMIT actually sent to Postgres — the list
 *  must not grow unbounded as a client keeps writing. */
export const POSTS_PER_PAGE = 12

/**
 * One page of published posts, newest first, plus the total count so the list
 * page can render pager controls without a second round trip.
 *
 * `page` is 1-based and clamped to >= 1. Never throws: any failure resolves to
 * an empty page, and /blog renders its empty state.
 */
export async function getPublishedPosts(
  page = 1
): Promise<{ posts: Post[]; total: number }> {
  const supabase = createPublicClient()
  if (!supabase) return { posts: [], total: 0 }

  const current = Math.max(1, Math.floor(page))
  const from = (current - 1) * POSTS_PER_PAGE

  try {
    // head:false + count:'exact' returns the rows and the unpaginated total in
    // one request.
    const { data, error, count } = await supabase
      .from('posts')
      .select('*', { count: 'exact' })
      .order('published_at', { ascending: false, nullsFirst: false })
      .order('created_at', { ascending: false })
      .range(from, from + POSTS_PER_PAGE - 1)

    if (error) {
      console.error('[getPublishedPosts] query failed:', error.message)
      return { posts: [], total: 0 }
    }

    return { posts: data ?? [], total: count ?? 0 }
  } catch (err) {
    console.error('[getPublishedPosts] threw:', err)
    return { posts: [], total: 0 }
  }
}

/** Published post slugs, for generateStaticParams on /blog/[slug]. Same
 *  cookie-less/RLS-scoped/never-throws reasoning as
 *  getPublishedServiceSlugs() below. */
export async function getPublishedPostSlugs(): Promise<string[]> {
  const supabase = createPublicClient()
  if (!supabase) return []

  try {
    const { data, error } = await supabase
      .from('posts')
      .select('slug')
      .order('published_at', { ascending: false, nullsFirst: false })

    if (error) {
      console.error('[getPublishedPostSlugs] query failed:', error.message)
      return []
    }

    return (data ?? []).map((row: { slug: string }) => row.slug)
  } catch (err) {
    console.error('[getPublishedPostSlugs] threw:', err)
    return []
  }
}

/** One published post by slug, or null when it doesn't exist or is a draft —
 *  the detail page turns null into notFound(). */
export async function getPublishedPostBySlug(slug: string): Promise<Post | null> {
  const supabase = createPublicClient()
  if (!supabase) return null

  try {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .eq('slug', slug)
      .maybeSingle<Post>()

    if (error) {
      console.error('[getPublishedPostBySlug] query failed:', error.message)
      return null
    }

    return data ?? null
  } catch (err) {
    console.error('[getPublishedPostBySlug] threw:', err)
    return null
  }
}

/** Published post slugs plus last-updated, for sitemap.ts. Separate from
 *  getPublishedPostSlugs for the same reason getPublishedServicesForSitemap is
 *  separate — generateStaticParams depends on that one staying a string[]. */
export async function getPublishedPostsForSitemap(): Promise<
  { slug: string; updated_at: string | null }[]
> {
  const supabase = createPublicClient()
  if (!supabase) return []

  try {
    const { data, error } = await supabase
      .from('posts')
      .select('slug, updated_at')
      .order('published_at', { ascending: false, nullsFirst: false })

    if (error) {
      console.error('[getPublishedPostsForSitemap] query failed:', error.message)
      return []
    }

    return data ?? []
  } catch (err) {
    console.error('[getPublishedPostsForSitemap] threw:', err)
    return []
  }
}

/* ── Public project reads ──────────────────────────────────────────────
 * Same cookie-less/RLS-scoped/never-throws shape as the service and post
 * reads above: only is_published rows are visible under the anon key, so a
 * draft project can't leak onto the live site even for a logged-in editor. */

/** Published project slugs, for generateStaticParams on /projects/[slug]. */
export async function getPublishedProjectSlugs(): Promise<string[]> {
  const supabase = createPublicClient()
  if (!supabase) return []

  try {
    const { data, error } = await supabase
      .from('projects')
      .select('slug')
      .order('sort_order', { ascending: true })

    if (error) {
      console.error('[getPublishedProjectSlugs] query failed:', error.message)
      return []
    }

    return (data ?? []).map((row: { slug: string }) => row.slug)
  } catch (err) {
    console.error('[getPublishedProjectSlugs] threw:', err)
    return []
  }
}

/** Published project slugs plus their last-updated timestamp, for sitemap.ts.
 *  Separate from getPublishedProjectSlugs for the same reason the service pair
 *  is separate — generateStaticParams depends on that one returning string[]. */
export async function getPublishedProjectsForSitemap(): Promise<
  { slug: string; updated_at: string | null }[]
> {
  const supabase = createPublicClient()
  if (!supabase) return []

  try {
    const { data, error } = await supabase
      .from('projects')
      .select('slug, updated_at')
      .order('sort_order', { ascending: true })

    if (error) {
      console.error('[getPublishedProjectsForSitemap] query failed:', error.message)
      return []
    }

    return data ?? []
  } catch (err) {
    console.error('[getPublishedProjectsForSitemap] threw:', err)
    return []
  }
}

/**
 * Published service slugs, for generateStaticParams on /services/[slug].
 *
 * Cookie-less by necessity: generateStaticParams runs at build time with no
 * request, so cookies() would throw — createPublicClient() reads with the anon
 * key, under whose RLS only published rows are visible, which is exactly the set
 * that should be pre-rendered. Never throws; [] on any failure just means those
 * paths render on demand instead of being pre-generated.
 */
export async function getPublishedServiceSlugs(): Promise<string[]> {
  const supabase = createPublicClient()
  if (!supabase) return []

  try {
    const { data, error } = await supabase
      .from('services')
      .select('slug')
      .order('sort_order', { ascending: true })

    if (error) {
      console.error('[getPublishedServiceSlugs] query failed:', error.message)
      return []
    }

    return (data ?? []).map((row: { slug: string }) => row.slug)
  } catch (err) {
    console.error('[getPublishedServiceSlugs] threw:', err)
    return []
  }
}

/**
 * Published service slugs plus their last-updated timestamp, for sitemap.ts.
 * A separate function rather than widening getPublishedServiceSlugs's return
 * shape, since generateStaticParams depends on that one staying a plain
 * string[]. Same cookie-less/RLS-scoped/never-throws shape otherwise.
 */
export async function getPublishedServicesForSitemap(): Promise<
  { slug: string; updated_at: string | null }[]
> {
  const supabase = createPublicClient()
  if (!supabase) return []

  try {
    const { data, error } = await supabase
      .from('services')
      .select('slug, updated_at')
      .order('sort_order', { ascending: true })

    if (error) {
      console.error('[getPublishedServicesForSitemap] query failed:', error.message)
      return []
    }

    return data ?? []
  } catch (err) {
    console.error('[getPublishedServicesForSitemap] threw:', err)
    return []
  }
}

/**
 * Every service row for the dashboard list, regardless of is_published — an
 * editor manages drafts too. Authenticated (cookie-aware) client; the caller
 * is always a protected dashboard route that has already required a session.
 *
 * Never throws: a failed query resolves to [], and the dashboard renders its
 * empty-list state rather than crashing the page.
 */
export async function getAllServices(): Promise<Service[]> {
  const supabase = await createClient()

  try {
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .order('sort_order', { ascending: true })

    if (error) {
      console.error('[getAllServices] query failed:', error.message)
      return []
    }

    return data ?? []
  } catch (err) {
    console.error('[getAllServices] threw:', err)
    return []
  }
}

/**
 * Every project for the dashboard list, drafts included. Authenticated
 * (cookie-aware) client; the caller is always a protected dashboard route.
 *
 * Never throws: a failed query resolves to [], and the dashboard renders its
 * empty-list state rather than crashing the page.
 */
export async function getAllProjects(): Promise<Project[]> {
  const supabase = await createClient()

  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('sort_order', { ascending: true })

    if (error) {
      console.error('[getAllProjects] query failed:', error.message)
      return []
    }

    return data ?? []
  } catch (err) {
    console.error('[getAllProjects] threw:', err)
    return []
  }
}

/**
 * Every blog post for the dashboard list, drafts included. Same shape and
 * reasoning as getAllServices() above.
 *
 * posts has no sort_order — it's chronological, newest first. Drafts have a
 * null published_at, and nullsFirst floats them to the top where an editor
 * wants them; created_at breaks ties so the order is stable rather than
 * whatever Postgres returns.
 */
export async function getAllPosts(): Promise<Post[]> {
  const supabase = await createClient()

  try {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .order('published_at', { ascending: false, nullsFirst: true })
      .order('created_at', { ascending: false })

    if (error) {
      console.error('[getAllPosts] query failed:', error.message)
      return []
    }

    return data ?? []
  } catch (err) {
    console.error('[getAllPosts] threw:', err)
    return []
  }
}

/** Every testimonial row for the dashboard list. Same shape and reasoning as
 *  getAllServices() above. */
export async function getAllTestimonials(): Promise<Testimonial[]> {
  const supabase = await createClient()

  try {
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .order('sort_order', { ascending: true })

    if (error) {
      console.error('[getAllTestimonials] query failed:', error.message)
      return []
    }

    return data ?? []
  } catch (err) {
    console.error('[getAllTestimonials] threw:', err)
    return []
  }
}

/** Every team row for the dashboard list. */
export async function getAllTeam(): Promise<Team[]> {
  const supabase = await createClient()

  try {
    const { data, error } = await supabase
      .from('team')
      .select('*')
      .order('sort_order', { ascending: true })

    if (error) {
      console.error('[getAllTeam] query failed:', error.message)
      return []
    }

    return data ?? []
  } catch (err) {
    console.error('[getAllTeam] threw:', err)
    return []
  }
}

/** Every gallery row for the dashboard list. */
export async function getAllGallery(): Promise<GalleryItem[]> {
  const supabase = await createClient()

  try {
    const { data, error } = await supabase
      .from('gallery')
      .select('*')
      .order('sort_order', { ascending: true })

    if (error) {
      console.error('[getAllGallery] query failed:', error.message)
      return []
    }

    return data ?? []
  } catch (err) {
    console.error('[getAllGallery] threw:', err)
    return []
  }
}

/** Every FAQ row for the dashboard list. */
export async function getAllFaqs(): Promise<Faq[]> {
  const supabase = await createClient()

  try {
    const { data, error } = await supabase
      .from('faqs')
      .select('*')
      .order('sort_order', { ascending: true })

    if (error) {
      console.error('[getAllFaqs] query failed:', error.message)
      return []
    }

    return data ?? []
  } catch (err) {
    console.error('[getAllFaqs] threw:', err)
    return []
  }
}

/** Every before/after row for the dashboard list. */
export async function getAllBeforeAfters(): Promise<BeforeAfter[]> {
  const supabase = await createClient()

  try {
    const { data, error } = await supabase
      .from('before_afters')
      .select('*')
      .order('sort_order', { ascending: true })

    if (error) {
      console.error('[getAllBeforeAfters] query failed:', error.message)
      return []
    }

    return data ?? []
  } catch (err) {
    console.error('[getAllBeforeAfters] threw:', err)
    return []
  }
}

/**
 * Every form submission for the dashboard inbox, newest first — spam and read
 * state are filtered client-side (a toggle, not a query), so this always
 * returns the full set the authenticated user is allowed to see under RLS
 * ("auth read submissions").
 */
export async function getAllFormSubmissions(): Promise<FormSubmission[]> {
  const supabase = await createClient()

  try {
    const { data, error } = await supabase
      .from('form_submissions')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('[getAllFormSubmissions] query failed:', error.message)
      return []
    }

    return data ?? []
  } catch (err) {
    console.error('[getAllFormSubmissions] threw:', err)
    return []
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

/** An empty SiteData, for when Supabase is unreachable or unconfigured. Every
 *  section handles zero rows (CLAUDE.md §6), so the site renders its empty
 *  states rather than 500ing. */
function emptySiteData(): SiteData {
  return {
    business: null,
    services: [],
    testimonials: [],
    team: [],
    gallery: [],
    faqs: [],
    before_afters: [],
    stats: [],
    process_steps: [],
    projects: [],
    features: [],
  }
}

/**
 * Fetch everything the public site renders, in one round trip.
 *
 * No business_id filter: one Supabase project holds exactly one business
 * (CLAUDE.md §1), so every row in every table belongs to it. Queries are not
 * filtered on is_published either — that gate lives in RLS, and this reads
 * with the cookie-less anon key so the gate always applies.
 *
 * Cookie-less is load-bearing, not an optimisation. With the cookie-aware
 * client, a logged-in editor's session reaches Postgres on public routes too,
 * `auth.role() = 'authenticated'` matches the "auth all services" policy, and
 * every draft renders on the live site for that one person — so the editor
 * can't use the site to check what visitors actually see. Same reasoning as
 * the blog reads above. The dashboard has its own readers (getAllServices and
 * friends) for the see-everything view.
 *
 * The secondary win: not touching cookies() keeps the public routes
 * statically prerenderable (CLAUDE.md §8). Dashboard edits still land
 * immediately — every mutation calls revalidatePath('/', 'layout').
 *
 * A failing query degrades to [] (or null for business) rather than taking the
 * whole page down. Check the server console if a section renders empty.
 */
export async function getBusinessData(): Promise<SiteData> {
  const supabase = createPublicClient()
  if (!supabase) {
    console.warn('[getBusinessData] Supabase env vars missing — rendering empty site data.')
    return emptySiteData()
  }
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
    projects,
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
      safeList<Project>(
        supabase.from('projects').select('*').order('sort_order', bySortOrder),
        'projects'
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
    projects,
    features,
  }
}
