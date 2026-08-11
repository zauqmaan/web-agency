import type { Metadata } from 'next'
import type { ComponentType } from 'react'
import dynamic from 'next/dynamic'
import AboutSection from '@/components/sections/AboutSection'
import CTASection from '@/components/sections/CTASection'
import ContactForm from '@/components/sections/ContactForm'
import FAQSection from '@/components/sections/FAQSection'
import FeaturesList from '@/components/sections/FeaturesList'
import Hero from '@/components/sections/Hero'
import MapSection from '@/components/sections/MapSection'
import PricingTable from '@/components/sections/PricingTable'
import ProcessSteps from '@/components/sections/ProcessSteps'
import ServicesGrid from '@/components/sections/ServicesGrid'
import StatsSection from '@/components/sections/StatsSection'
import TeamGrid from '@/components/sections/TeamGrid'
import { resolveColors } from '@/lib/colors'
import { buildHomeMetadata } from '@/lib/seo'
import { getBusinessData, getBusinessProfile, getSeoSettings } from '@/lib/supabase/server'
import { getActiveTemplate } from '@/templates'
import type { SectionProps, SectionType } from '@/types/template'

// Code-split via next/dynamic rather than a static import: each is a server
// wrapper around a client leaf with real bundle weight (lightbox modal,
// carousel, drag-slider), and a given deployment's template may never
// reference some of them — dynamic import keeps their JS out of the bundle
// entirely when unused, and as a separate chunk when it is.
const BeforeAfter = dynamic(() => import('@/components/sections/BeforeAfter'))
const Gallery = dynamic(() => import('@/components/sections/Gallery'))
const TestimonialsSlider = dynamic(() => import('@/components/sections/TestimonialsSlider'))
// Not for bundle weight — ProjectsGrid is a plain Server Component — but
// because only some templates enable Projects at all, and a deployment that
// doesn't should not pay to resolve it.
const ProjectsGrid = dynamic(() => import('@/components/sections/ProjectsGrid'))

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
  projects: ProjectsGrid,
}

export async function generateMetadata(): Promise<Metadata> {
  const template = getActiveTemplate()
  const [business, seo] = await Promise.all([getBusinessProfile(), getSeoSettings()])
  return buildHomeMetadata(template, seo, business)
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
