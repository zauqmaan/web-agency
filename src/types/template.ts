import type {
  Business,
  Service,
  Testimonial,
  Team,
  GalleryItem,
  Faq,
  BeforeAfter,
} from './database'

export type SectionType =
  | 'hero' | 'about' | 'services' | 'testimonials' | 'gallery' | 'team'
  | 'cta' | 'map' | 'faq' | 'stats' | 'pricing' | 'process' | 'before-after'
  | 'features' | 'contact'

export interface BrandColors {
  primary: string
  secondary: string
  accent: string
  background: string
  text: string
}

export interface TemplateConfig {
  id: string
  name: string
  description: string
  colors: BrandColors
  fonts?: { heading: string; body: string }
  pages: string[]
  homeSections: { type: SectionType; variant: string; label?: string }[]
  navigation: { label: string; href: string; highlight?: boolean }[]
  editableSections: string[]
  forms: {
    contact: { fields: string[] }
    booking: { enabled: boolean; label: string; fields: string[] }
  }
  seo: { title: string; description: string; keywords: string[] }
  images: Record<string, string>
  labels?: Record<string, string>
}

/**
 * Everything the public site needs for one render pass, as returned by
 * getBusinessData() in src/lib/supabase/server.ts. Arrays are always arrays —
 * a failed query yields [], never null and never a throw.
 */
export interface SiteData {
  business: Business | null
  services: Service[]
  testimonials: Testimonial[]
  team: Team[]
  gallery: GalleryItem[]
  faqs: Faq[]
  before_afters: BeforeAfter[]
}

// The one signature every section component uses. No exceptions — CLAUDE.md §4.
export interface SectionProps {
  data: SiteData
  colors: BrandColors
  variant: string
  label?: string
}
