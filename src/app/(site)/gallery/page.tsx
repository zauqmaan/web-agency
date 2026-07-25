import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import CTASection from '@/components/sections/CTASection'
import Gallery from '@/components/sections/Gallery'
import JsonLd from '@/components/seo/JsonLd'
import { resolveColors } from '@/lib/colors'
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo'
import { getBusinessData, getBusinessProfile, getSeoSettings } from '@/lib/supabase/server'
import { getActiveTemplate, isPageEnabled, sectionVariant } from '@/templates'

export async function generateMetadata(): Promise<Metadata> {
  const [business, seo] = await Promise.all([getBusinessProfile(), getSeoSettings()])
  const name = business?.name?.trim() || 'Us'
  return buildPageMetadata({
    title: `Gallery | ${name}`,
    description: `A look at our work at ${name}.`,
    path: '/gallery',
    seo,
    business,
  })
}

export default async function GalleryPage() {
  const template = getActiveTemplate()
  if (!isPageEnabled(template, 'gallery')) notFound()

  const data = await getBusinessData()
  const colors = resolveColors(template, data.business)
  const shared = { data, colors, images: template.images }
  const heading = template.labels?.gallery ?? 'Gallery'

  return (
    <>
      {/* See about/page.tsx for why this sr-only h1 exists. */}
      <h1 className="sr-only">{heading}</h1>
      <Gallery {...shared} variant={sectionVariant(template, 'gallery', 'grid')} label={heading} />
      <CTASection {...shared} variant={sectionVariant(template, 'cta', 'booking')} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: heading, path: '/gallery' },
        ])}
      />
    </>
  )
}
