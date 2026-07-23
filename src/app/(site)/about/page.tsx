import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import AboutSection from '@/components/sections/AboutSection'
import CTASection from '@/components/sections/CTASection'
import StatsSection from '@/components/sections/StatsSection'
import TeamGrid from '@/components/sections/TeamGrid'
import TestimonialsSlider from '@/components/sections/TestimonialsSlider'
import { resolveColors } from '@/lib/colors'
import { buildPageMetadata } from '@/lib/seo'
import { getBusinessData, getBusinessProfile, getSeoSettings } from '@/lib/supabase/server'
import { getActiveTemplate, isPageEnabled, sectionVariant } from '@/templates'

export async function generateMetadata(): Promise<Metadata> {
  const [business, seo] = await Promise.all([getBusinessProfile(), getSeoSettings()])
  const name = business?.name?.trim() || 'Us'
  return buildPageMetadata({
    title: seo?.about_title?.trim() || `About | ${name}`,
    description:
      seo?.about_description?.trim() ||
      business?.description?.trim() ||
      `Learn more about ${name}.`,
    seo,
  })
}

export default async function AboutPage() {
  const template = getActiveTemplate()
  if (!isPageEnabled(template, 'about')) notFound()

  const data = await getBusinessData()
  const colors = resolveColors(template, data.business)
  const shared = { data, colors, images: template.images }

  return (
    <>
      <AboutSection {...shared} variant={sectionVariant(template, 'about', 'split-image-text')} />
      <StatsSection {...shared} variant="default" />
      <TeamGrid {...shared} variant="default" label={template.labels?.team ?? 'Our Team'} />
      <TestimonialsSlider
        {...shared}
        variant={sectionVariant(template, 'testimonials', 'slider')}
        label="What our clients say"
      />
      <CTASection {...shared} variant={sectionVariant(template, 'cta', 'booking')} />
    </>
  )
}
