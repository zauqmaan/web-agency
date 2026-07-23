import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import CTASection from '@/components/sections/CTASection'
import ServicesGrid from '@/components/sections/ServicesGrid'
import { resolveColors } from '@/lib/colors'
import { buildPageMetadata } from '@/lib/seo'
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
    seo,
  })
}

export default async function ServicesPage() {
  const template = getActiveTemplate()
  if (!isPageEnabled(template, 'services')) notFound()

  const data = await getBusinessData()
  const colors = resolveColors(template, data.business)
  const shared = { data, colors, images: template.images }

  return (
    <>
      <ServicesGrid
        {...shared}
        variant={sectionVariant(template, 'services', 'cards')}
        label={template.labels?.services ?? 'Services'}
      />
      <CTASection {...shared} variant={sectionVariant(template, 'cta', 'booking')} />
    </>
  )
}
