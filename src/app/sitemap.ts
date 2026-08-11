import type { MetadataRoute } from 'next'
import {
  getBusinessProfile,
  getPublishedPostsForSitemap,
  getPublishedProjectsForSitemap,
  getPublishedServicesForSitemap,
} from '@/lib/supabase/server'
import { getActiveTemplate, isPageEnabled } from '@/templates'

/** Static page routes that are gated by the active template's `pages` array —
 *  privacy/terms are deliberately excluded here since they're never gated
 *  (see privacy/page.tsx). */
const STATIC_PAGES = [
  'about',
  'services',
  'gallery',
  'projects',
  'contact',
  'booking',
  'blog',
] as const

/**
 * sitemap.xml is a standalone XML route, not part of the page Metadata /
 * metadataBase system — every URL here has to be absolute by hand.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, '')
  const template = getActiveTemplate()

  // Blog is opt-in and off by default, so skip the posts query entirely when
  // this template has no /blog — its URLs would be filtered out below anyway.
  const blogEnabled = isPageEnabled(template, 'blog')
  // Same reasoning as blog: Projects is opt-in per template, so a deployment
  // without it skips the query rather than fetching rows only to filter them
  // out below.
  const projectsEnabled = isPageEnabled(template, 'projects')

  const [business, services, posts, projects] = await Promise.all([
    getBusinessProfile(),
    getPublishedServicesForSitemap(),
    blogEnabled ? getPublishedPostsForSitemap() : Promise.resolve([]),
    projectsEnabled ? getPublishedProjectsForSitemap() : Promise.resolve([]),
  ])

  const lastModified = business?.updated_at ? new Date(business.updated_at) : new Date()
  const entries: MetadataRoute.Sitemap = [{ url: base, lastModified }]

  for (const page of STATIC_PAGES) {
    if (isPageEnabled(template, page)) {
      entries.push({ url: `${base}/${page}`, lastModified })
    }
  }

  entries.push({ url: `${base}/privacy`, lastModified })
  entries.push({ url: `${base}/terms`, lastModified })

  // A service detail page 404s if 'services' itself isn't enabled for this
  // template — no point listing URLs that don't resolve.
  if (isPageEnabled(template, 'services')) {
    for (const service of services) {
      entries.push({
        url: `${base}/services/${service.slug}`,
        lastModified: service.updated_at ? new Date(service.updated_at) : lastModified,
      })
    }
  }

  // Same gating as services above.
  if (projectsEnabled) {
    for (const project of projects) {
      entries.push({
        url: `${base}/projects/${project.slug}`,
        lastModified: project.updated_at ? new Date(project.updated_at) : lastModified,
      })
    }
  }

  // Same gating as services above — a post detail page 404s when the template
  // has no blog, so listing its URLs would advertise dead links.
  if (blogEnabled) {
    for (const post of posts) {
      entries.push({
        url: `${base}/blog/${post.slug}`,
        lastModified: post.updated_at ? new Date(post.updated_at) : lastModified,
      })
    }
  }

  return entries
}
