import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { resolveColors } from '@/lib/colors'
import { getBusinessBranding } from '@/lib/supabase/server'
import { getActiveTemplate } from '@/templates'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export function generateMetadata(): Metadata {
  const template = getActiveTemplate()
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL

  return {
    // Relative OG/canonical URLs resolve against this. Absent in local dev,
    // which Next tolerates with a warning.
    metadataBase: siteUrl ? new URL(siteUrl) : undefined,
    title: template.seo.title,
    description: template.seo.description,
    keywords: template.seo.keywords,
  }
}

/**
 * Root layout. Resolves the brand palette once per render and injects it as
 * --brand-* custom properties on <body>, where the @theme inline mapping in
 * globals.css turns them into Tailwind's bg-primary / text-text / border-accent
 * tokens (ROADMAP §4).
 *
 * The template id is validated at build time (next.config.ts →
 * assertValidTemplateId), so getActiveTemplate() cannot throw here in a real
 * deployment. Only getBusinessBranding() degrades: an unreachable Supabase
 * falls back to the template palette rather than 500-ing every page, and it
 * avoids cookies() specifically so this layout stays statically prerendered.
 */
export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const template = getActiveTemplate()
  const business = await getBusinessBranding()
  const colors = resolveColors(template, business)

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        className="flex min-h-full flex-col"
        style={
          {
            '--brand-primary': colors.primary,
            '--brand-secondary': colors.secondary,
            '--brand-accent': colors.accent,
            '--brand-background': colors.background,
            '--brand-text': colors.text,
          } as React.CSSProperties
        }
      >
        {children}
      </body>
    </html>
  )
}
