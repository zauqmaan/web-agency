import type { NextConfig } from 'next'
import { assertValidTemplateId } from './src/templates'

// Fail loudly, at build/startup, if this deployment's template id is missing or
// unknown. Next evaluates next.config before building or serving, so a bad
// NEXT_PUBLIC_TEMPLATE_ID fails the build here instead of shipping a
// working-looking site with silently broken forms. See src/templates/index.ts.
assertValidTemplateId()

/**
 * Supabase Storage host, derived from the project URL rather than hardcoded —
 * every deployment points at a different Supabase project (CLAUDE.md §1), so a
 * literal hostname here would break on the second client.
 *
 * Next 16 replaced images.domains with images.remotePatterns (CLAUDE.md §7).
 * Without this entry, next/image refuses to load logos and gallery images
 * uploaded through the dashboard.
 */
function supabaseImagePattern() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  if (!url) return []

  try {
    const { hostname } = new URL(url)
    return [
      {
        protocol: 'https' as const,
        hostname,
        // Scoped to the public storage prefix: this allowlists an image host,
        // not the whole Supabase API surface.
        pathname: '/storage/v1/object/public/**',
      },
    ]
  } catch {
    console.warn(`[next.config] NEXT_PUBLIC_SUPABASE_URL is not a valid URL: ${JSON.stringify(url)}`)
    return []
  }
}

const nextConfig: NextConfig = {
  images: {
    remotePatterns: supabaseImagePattern(),
  },
}

export default nextConfig
