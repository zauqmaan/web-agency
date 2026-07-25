import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import AboutSection from '@/components/sections/AboutSection'
import CTASection from '@/components/sections/CTASection'
import StatsSection from '@/components/sections/StatsSection'
import TeamGrid from '@/components/sections/TeamGrid'
import TestimonialsSlider from '@/components/sections/TestimonialsSlider'
import JsonLd from '@/components/seo/JsonLd'
import { resolveColors } from '@/lib/colors'
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo'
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
    path: '/about',
    seo,
    business,
  })
}

export default async function AboutPage() {
  const template = getActiveTemplate()
  if (!isPageEnabled(template, 'about')) notFound()

  const data = await getBusinessData()
  const colors = resolveColors(template, data.business)
  const shared = { data, colors, images: template.images }
  const name = data.business?.name?.trim() || 'Us'

  return (
    <>
      {/* Sections are locked to {data, colors, variant, label, images}
       *  (CLAUDE.md §4), with no way to render an h1 conditionally — this
       *  sr-only h1 carries the page's heading invisibly, satisfying
       *  one-h1-per-page (ROADMAP §8) without touching a shared component. */}
      <h1 className="sr-only">About {name}</h1>
      <AboutSection {...shared} variant={sectionVariant(template, 'about', 'split-image-text')} />
      <StatsSection {...shared} variant="default" />
      <TeamGrid {...shared} variant="default" label={template.labels?.team ?? 'Our Team'} />
      <TestimonialsSlider
        {...shared}
        variant={sectionVariant(template, 'testimonials', 'slider')}
        label="What our clients say"
      />
      <CTASection {...shared} variant={sectionVariant(template, 'cta', 'booking')} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ])}
      />
    </>
  )
}
