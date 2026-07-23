import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import CTASection from '@/components/sections/CTASection'
import Gallery from '@/components/sections/Gallery'
import { resolveColors } from '@/lib/colors'
import { buildPageMetadata } from '@/lib/seo'
import { getBusinessData, getBusinessProfile, getSeoSettings } from '@/lib/supabase/server'
import { getActiveTemplate, isPageEnabled, sectionVariant } from '@/templates'

export async function generateMetadata(): Promise<Metadata> {
  const [business, seo] = await Promise.all([getBusinessProfile(), getSeoSettings()])
  const name = business?.name?.trim() || 'Us'
  return buildPageMetadata({
    title: `Gallery | ${name}`,
    description: `A look at our work at ${name}.`,
    seo,
  })
}

export default async function GalleryPage() {
  const template = getActiveTemplate()
  if (!isPageEnabled(template, 'gallery')) notFound()

  const data = await getBusinessData()
  const colors = resolveColors(template, data.business)
  const shared = { data, colors, images: template.images }

  return (
    <>
      <Gallery
        {...shared}
        variant={sectionVariant(template, 'gallery', 'grid')}
        label={template.labels?.gallery ?? 'Gallery'}
      />
      <CTASection {...shared} variant={sectionVariant(template, 'cta', 'booking')} />
    </>
  )
}
