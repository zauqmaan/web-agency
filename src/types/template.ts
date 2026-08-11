import type {
  Business,
  Service,
  Testimonial,
  Team,
  GalleryItem,
  Faq,
  BeforeAfter,
  Stat,
  ProcessStep,
  Feature,
  Project,
} from './database'

export type SectionType =
  | 'hero' | 'about' | 'services' | 'testimonials' | 'gallery' | 'team'
  | 'cta' | 'map' | 'faq' | 'stats' | 'pricing' | 'process' | 'before-after'
  | 'features' | 'contact' | 'projects'

export interface BrandColors {
  primary: string
  secondary: string
  accent: string
  background: string
  text: string
}

/** One navigation entry. `highlight` renders it as the CTA button (Reserve,
 *  Book Now, Get a Quote) rather than a plain link. */
export interface NavItem {
  label: string
  href: string
  highlight?: boolean
}

export interface TemplateConfig {
  id: string
  name: string
  description: string
  colors: BrandColors
  fonts?: { heading: string; body: string }
  pages: string[]
  homeSections: { type: SectionType; variant: string; label?: string }[]
  navigation: NavItem[]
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
  stats: Stat[]
  process_steps: ProcessStep[]
  projects: Project[]
  features: Feature[]
}

// The one signature every section component uses. No exceptions — CLAUDE.md §4.
export interface SectionProps {
  data: SiteData
  colors: BrandColors
  variant: string
  label?: string
  /**
   * The active template's `images` map, forwarded by the renderer.
   *
   * Sections need the template's default artwork (Hero's images.hero above all)
   * and `data` only carries database rows. Every section still receives the
   * identical prop shape, which is what CLAUDE.md §4's uniformity rule is
   * protecting — this is one more field on that shape, not a per-section prop.
   *
   * Database values win over these; see Hero for the resolution order.
   */
  images?: Record<string, string>
}
