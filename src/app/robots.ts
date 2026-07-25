import type { MetadataRoute } from 'next'

// Non-production deployments must be noindex — indexed staging duplicates
// are a real SEO problem (ROADMAP §8).
export default function robots(): MetadataRoute.Robots {
  const isProd = process.env.VERCEL_ENV === 'production'
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'
  return {
    // Even in production, /dashboard and /preview must stay out of the index
    // — the dashboard is behind auth anyway, and /preview/[template] also
    // carries its own page-level noindex (see preview/[template]/page.tsx).
    rules: isProd
      ? { userAgent: '*', allow: '/', disallow: ['/dashboard/', '/preview/'] }
      : { userAgent: '*', disallow: '/' },
    sitemap: `${base}/sitemap.xml`,
  }
}
