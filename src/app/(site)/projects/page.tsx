import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import CTASection from '@/components/sections/CTASection'
import ProjectsGrid from '@/components/sections/ProjectsGrid'
import JsonLd from '@/components/seo/JsonLd'
import { resolveColors } from '@/lib/colors'
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo'
import { getBusinessData, getBusinessProfile, getSeoSettings } from '@/lib/supabase/server'
import { getActiveTemplate, isPageEnabled, sectionVariant } from '@/templates'

export async function generateMetadata(): Promise<Metadata> {
  const template = getActiveTemplate()
  const [business, seo] = await Promise.all([getBusinessProfile(), getSeoSettings()])
  const name = business?.name?.trim() || 'Us'
  // A template can rename this the way restaurant renames services to "Menu" —
  // "Case Studies" for a consultancy, "Portfolio" for a studio.
  const heading = template.labels?.projects ?? 'Projects'
  return buildPageMetadata({
    title: `${heading} | ${name}`,
    description: `Recent work from ${name}.`,
    path: '/projects',
    seo,
    business,
  })
}

export default async function ProjectsPage() {
  const template = getActiveTemplate()
  if (!isPageEnabled(template, 'projects')) notFound()

  const data = await getBusinessData()
  const colors = resolveColors(template, data.business)
  const shared = { data, colors, images: template.images }
  const heading = template.labels?.projects ?? 'Projects'

  return (
    <>
      {/* See about/page.tsx for why this sr-only h1 exists. */}
      <h1 className="sr-only">{heading}</h1>
      <ProjectsGrid
        {...shared}
        variant={sectionVariant(template, 'projects', 'cards')}
        label={heading}
      />
      <CTASection {...shared} variant={sectionVariant(template, 'cta', 'booking')} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: heading, path: '/projects' },
        ])}
      />
    </>
  )
}
