import type { Metadata } from 'next'
import type { Business, Post, Service, SeoSettings } from '@/types/database'
import type { TemplateConfig } from '@/types/template'

/** Treat empty/whitespace strings as absent, so a blank dashboard field falls
 *  back to the template default rather than overriding it with nothing. */
function clean(value: string | null | undefined): string | undefined {
  const trimmed = value?.trim()
  return trimmed ? trimmed : undefined
}

/**
 * Serialises a JSON-LD object for a <script type="application/ld+json">. Same
 * pattern as FAQSection.tsx's faqStructuredData: JSON.stringify escapes quotes
 * and backslashes but not "</script>", so an object containing that string in
 * a value would close the tag early and everything after it would parse as
 * HTML. Escaping "<" to < is the standard fix and is still valid JSON.
 */
function toJsonLdScript(data: object): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

/**
 * Only for JSON-LD — a <script> tag's content is inert JSON with no
 * Next.js URL resolution, unlike the Metadata fields below, which resolve a
 * relative `path` against `metadataBase` (set once in the root layout from
 * NEXT_PUBLIC_SITE_URL). Passes an already-absolute URL through unchanged.
 */
function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path
  const base = (process.env.NEXT_PUBLIC_SITE_URL ?? '').trim().replace(/\/$/, '')
  return `${base}${path.startsWith('/') ? path : `/${path}`}`
}

/** Set only by pages that are genuinely an article (a blog post), to switch
 *  og:type from 'website' and emit the article:* meta tags. Omitted everywhere
 *  else, which is why every other caller keeps 'website' unchanged. */
interface ArticleMeta {
  publishedTime?: string
  modifiedTime?: string
  authors?: string[]
}

interface MetadataInput {
  title: string
  description?: string
  keywords?: string[]
  /** This page's path, e.g. '/', '/about', '/services/some-slug'. Resolved
   *  against metadataBase for the canonical link and OG url — see
   *  src/app/layout.tsx. A query string is allowed and preserved, which is how
   *  /blog?page=2 gets a self-referencing canonical instead of pointing at
   *  page 1. */
  path: string
  seo: SeoSettings | null
  business: Business | null
  article?: ArticleMeta
}

/** Shared shape behind buildHomeMetadata and buildPageMetadata — canonical
 *  URL, Open Graph, Twitter card and Search Console verification, kept in one
 *  place so every public page's tags stay uniform (ROADMAP §8). */
function buildMetadata({
  title,
  description,
  keywords,
  path,
  seo,
  business,
  article,
}: MetadataInput): Metadata {
  // OG image falls back to the business logo when no dedicated og_image_url
  // is set — a client who has uploaded a logo but never visited the SEO tab
  // still gets a real image in link previews instead of none.
  const ogImage = clean(seo?.og_image_url) ?? clean(business?.logo_url)
  const verification = clean(seo?.google_site_verification)
  const siteName = business?.name?.trim() || undefined

  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      // A blog post is an article, not a website — Next turns the extra fields
      // below into article:published_time / article:author. Spread rather than
      // set to undefined: OpenGraph's type is a discriminated union, so
      // publishedTime is only a valid key once type is 'article'.
      ...(article
        ? {
            type: 'article' as const,
            publishedTime: article.publishedTime,
            modifiedTime: article.modifiedTime,
            authors: article.authors,
          }
        : { type: 'website' as const }),
      url: path,
      siteName,
      images: ogImage ? [ogImage] : undefined,
    },
    twitter: {
      card: ogImage ? 'summary_large_image' : 'summary',
      title,
      description,
      images: ogImage ? [ogImage] : undefined,
    },
    verification: verification ? { google: verification } : undefined,
  }
}

/**
 * Home-page metadata: template SEO defaults overridden by the seo_settings row
 * when a client has filled one in (ROADMAP §5, §8). Every override is optional —
 * a missing or empty field keeps the template default, so a fresh deployment
 * with no seo_settings still ships correct tags.
 */
export function buildHomeMetadata(
  template: TemplateConfig,
  seo: SeoSettings | null,
  business: Business | null
): Metadata {
  const title = clean(seo?.home_title) ?? template.seo.title
  const description = clean(seo?.home_description) ?? template.seo.description
  const keywords =
    seo?.home_keywords && seo.home_keywords.length > 0
      ? seo.home_keywords
      : template.seo.keywords

  return buildMetadata({ title, description, keywords, path: '/', seo, business })
}

/**
 * Metadata for a non-home public page (about, services, gallery, contact,
 * booking, a service detail, the legal pages). The caller resolves the visible
 * title/description itself — overlaying the matching seo_settings field where one
 * exists (about_*, services_*, contact_*) via clean(), else a template- or
 * business-derived default — and this wraps them in the OpenGraph/Twitter and
 * verification shell, kept identical to buildHomeMetadata so tags stay uniform
 * across the site. No keywords: only the home row carries them.
 */
export function buildPageMetadata(opts: {
  title: string
  description?: string
  path: string
  seo: SeoSettings | null
  business: Business | null
  /** Blog posts only — see ArticleMeta. Every other page omits it and keeps
   *  og:type 'website'. */
  article?: ArticleMeta
}): Metadata {
  return buildMetadata(opts)
}

/** 'monday' -> 'Monday'. working_hours[].day is a strict lowercase enum
 *  (WORKING_DAYS in validation.ts), never free text. */
function capitalizeDay(day: string): string {
  const trimmed = day.trim()
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1)
}

/**
 * LocalBusiness structured data — name, address, geo, phone and opening hours,
 * rendered once sitewide from src/app/(site)/layout.tsx. Plain capitalised day
 * names ("Monday") for dayOfWeek, matching Google's own Search Central
 * examples, rather than the full https://schema.org/Monday URI form.
 */
export function buildLocalBusinessJsonLd(business: Business): string {
  const hasAddress = [
    business.address,
    business.city,
    business.state,
    business.zip,
    business.country,
  ].some((part) => part && part.trim() !== '')

  const address = hasAddress
    ? {
        '@type': 'PostalAddress',
        streetAddress: business.address ?? undefined,
        addressLocality: business.city ?? undefined,
        addressRegion: business.state ?? undefined,
        postalCode: business.zip ?? undefined,
        addressCountry: business.country ?? undefined,
      }
    : undefined

  const geo =
    business.latitude != null && business.longitude != null
      ? { '@type': 'GeoCoordinates', latitude: business.latitude, longitude: business.longitude }
      : undefined

  // Closed or incomplete days are skipped entirely rather than emitted with
  // null opens/closes — an OpeningHoursSpecification with no opens/closes
  // isn't meaningful structured data.
  const openingHoursSpecification = (business.working_hours ?? [])
    .filter((entry) => !entry.closed && entry.open && entry.close)
    .map((entry) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: capitalizeDay(entry.day),
      opens: entry.open,
      closes: entry.close,
    }))

  return toJsonLdScript({
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: business.name,
    url: absoluteUrl('/'),
    telephone: business.phone ?? undefined,
    image: business.logo_url ? absoluteUrl(business.logo_url) : undefined,
    address,
    geo,
    openingHoursSpecification:
      openingHoursSpecification.length > 0 ? openingHoursSpecification : undefined,
  })
}

/**
 * Service structured data for a single service-detail page. offers is only
 * emitted when price_numeric is set — priceCurrency is hardcoded to 'USD'
 * since no currency column exists anywhere in the schema; this is a documented
 * template default, not a per-business setting.
 */
export function buildServiceJsonLd(service: Service, business: Business | null, path: string): string {
  return toJsonLdScript({
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.description ?? undefined,
    image: service.image_url ? absoluteUrl(service.image_url) : undefined,
    url: absoluteUrl(path),
    provider: business ? { '@type': 'LocalBusiness', name: business.name } : undefined,
    offers:
      service.price_numeric != null
        ? { '@type': 'Offer', price: service.price_numeric, priceCurrency: 'USD' }
        : undefined,
  })
}

/**
 * BlogPosting structured data for a single blog post.
 *
 * author is only emitted when the post names one — Google treats an Article
 * with a blank author as lower quality than one with none, and author_name is
 * an optional column. datePublished likewise falls back to created_at so a
 * post published before the date field was filled in still carries a date.
 */
export function buildArticleJsonLd(post: Post, business: Business | null, path: string): string {
  return toJsonLdScript({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: clean(post.excerpt) ?? clean(post.seo_description),
    image: post.cover_image_url ? absoluteUrl(post.cover_image_url) : undefined,
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    datePublished: post.published_at ?? post.created_at ?? undefined,
    dateModified: post.updated_at ?? post.published_at ?? undefined,
    author: clean(post.author_name)
      ? { '@type': 'Person', name: post.author_name }
      : business
        ? { '@type': 'Organization', name: business.name }
        : undefined,
    publisher: business ? { '@type': 'Organization', name: business.name } : undefined,
  })
}

/** Generic BreadcrumbList builder — every non-home public page renders one,
 *  from a plain ordered list of { name, path }. */
export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]): string {
  return toJsonLdScript({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  })
}
