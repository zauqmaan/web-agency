import type { Metadata } from 'next'
import type { ComponentType } from 'react'
import AboutSection from '@/components/sections/AboutSection'
import BeforeAfter from '@/components/sections/BeforeAfter'
import CTASection from '@/components/sections/CTASection'
import ContactForm from '@/components/sections/ContactForm'
import FAQSection from '@/components/sections/FAQSection'
import FeaturesList from '@/components/sections/FeaturesList'
import Gallery from '@/components/sections/Gallery'
import Hero from '@/components/sections/Hero'
import MapSection from '@/components/sections/MapSection'
import PricingTable from '@/components/sections/PricingTable'
import ProcessSteps from '@/components/sections/ProcessSteps'
import ServicesGrid from '@/components/sections/ServicesGrid'
import StatsSection from '@/components/sections/StatsSection'
import TeamGrid from '@/components/sections/TeamGrid'
import TestimonialsSlider from '@/components/sections/TestimonialsSlider'
import { resolveColors } from '@/lib/colors'
import { buildHomeMetadata } from '@/lib/seo'
import { getBusinessData, getSeoSettings } from '@/lib/supabase/server'
import { getActiveTemplate } from '@/templates'
import type { SectionProps, SectionType } from '@/types/template'

/**
 * The dynamic renderer (ROADMAP §5). Each SectionType maps to exactly one shared
 * component; a template asks for a type + variant and the home page renders it
 * with the uniform SectionProps. This map is the single place that knows which
 * component backs each type — templates never import components directly.
 */
const sectionComponents: Record<SectionType, ComponentType<SectionProps>> = {
  hero: Hero,
  about: AboutSection,
  services: ServicesGrid,
  testimonials: TestimonialsSlider,
  gallery: Gallery,
  team: TeamGrid,
  cta: CTASection,
  map: MapSection,
  faq: FAQSection,
  stats: StatsSection,
  pricing: PricingTable,
  process: ProcessSteps,
  'before-after': BeforeAfter,
  features: FeaturesList,
  contact: ContactForm,
}

export async function generateMetadata(): Promise<Metadata> {
  const template = getActiveTemplate()
  const seo = await getSeoSettings()
  return buildHomeMetadata(template, seo)
}

export default async function HomePage() {
  const template = getActiveTemplate()
  const data = await getBusinessData()
  const colors = resolveColors(template, data.business)

  return (
    <>
      {template.homeSections.map((section, i) => {
        const Section = sectionComponents[section.type]
        // A bad or not-yet-built section type must never crash the page — skip it
        // and render everything else (CLAUDE.md §4).
        if (!Section) return null
        return (
          <Section
            key={i}
            data={data}
            colors={colors}
            variant={section.variant}
            label={section.label}
            images={template.images}
          />
        )
      })}
    </>
  )
}
