// TODO: JSON-LD builders (LocalBusiness, Service, FAQPage, BreadcrumbList).
import type { Metadata } from 'next'
import type { TemplateConfig } from '@/types/template'
import type { SeoSettings } from '@/types/database'

/** Treat empty/whitespace strings as absent, so a blank dashboard field falls
 *  back to the template default rather than overriding it with nothing. */
function clean(value: string | null | undefined): string | undefined {
  const trimmed = value?.trim()
  return trimmed ? trimmed : undefined
}

/**
 * Home-page metadata: template SEO defaults overridden by the seo_settings row
 * when a client has filled one in (ROADMAP §5, §8). Every override is optional —
 * a missing or empty field keeps the template default, so a fresh deployment
 * with no seo_settings still ships correct tags.
 */
export function buildHomeMetadata(
  template: TemplateConfig,
  seo: SeoSettings | null
): Metadata {
  const title = clean(seo?.home_title) ?? template.seo.title
  const description = clean(seo?.home_description) ?? template.seo.description
  const keywords =
    seo?.home_keywords && seo.home_keywords.length > 0
      ? seo.home_keywords
      : template.seo.keywords
  const ogImage = clean(seo?.og_image_url)
  const verification = clean(seo?.google_site_verification)

  return {
    title,
    description,
    keywords,
    openGraph: {
      title,
      description,
      type: 'website',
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
  seo: SeoSettings | null
}): Metadata {
  const { title, description, seo } = opts
  const ogImage = clean(seo?.og_image_url)
  const verification = clean(seo?.google_site_verification)

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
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
