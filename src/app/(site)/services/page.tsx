import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import CTASection from '@/components/sections/CTASection'
import ServicesGrid from '@/components/sections/ServicesGrid'
import JsonLd from '@/components/seo/JsonLd'
import { resolveColors } from '@/lib/colors'
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo'
import { getBusinessData, getBusinessProfile, getSeoSettings } from '@/lib/supabase/server'
import { getActiveTemplate, isPageEnabled, sectionVariant } from '@/templates'

export async function generateMetadata(): Promise<Metadata> {
  const template = getActiveTemplate()
  const [business, seo] = await Promise.all([getBusinessProfile(), getSeoSettings()])
  const name = business?.name?.trim() || 'Us'
  // The restaurant's "Menu" wording lives in labels.services; a template without
  // a rename falls back to the generic word.
  const heading = template.labels?.services ?? 'Services'
  return buildPageMetadata({
    title: seo?.services_title?.trim() || `${heading} | ${name}`,
    description:
      seo?.services_description?.trim() || `Explore what ${name} has to offer.`,
    path: '/services',
    seo,
    business,
  })
}

export default async function ServicesPage() {
  const template = getActiveTemplate()
  if (!isPageEnabled(template, 'services')) notFound()

  const data = await getBusinessData()
  const colors = resolveColors(template, data.business)
  const shared = { data, colors, images: template.images }
  const heading = template.labels?.services ?? 'Services'

  return (
    <>
      {/* See about/page.tsx for why this sr-only h1 exists. */}
      <h1 className="sr-only">{heading}</h1>
      <ServicesGrid {...shared} variant={sectionVariant(template, 'services', 'cards')} label={heading} />
      <CTASection {...shared} variant={sectionVariant(template, 'cta', 'booking')} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: heading, path: '/services' },
        ])}
      />
    </>
  )
}
