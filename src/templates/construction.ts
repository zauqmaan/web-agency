import type { TemplateConfig } from '@/types/template'

export const constructionTemplate: TemplateConfig = {
  id: 'construction',
  name: 'Construction',
  description: 'General contractors, remodelers, and construction companies',
  // Orange this saturated needs to darken before white text sits on it safely
  // — a brighter #E8590C-style orange clears barely 3.5:1. #B8470F holds the
  // same bold hue at 5.3:1 white-on-primary and 4.8:1 on the background.
  // Accent is a deeper rust in the same family so a badge doesn't compete
  // with a primary button. Verified with auditPalette() in src/lib/colors.ts.
  colors: {
    primary: '#B8470F', secondary: '#2B2825', accent: '#8A3A0C',
    background: '#F5F4F1', text: '#221F1C',
  },
  fonts: { heading: 'Archivo', body: 'Archivo' },
  // No 'booking' — quotes come through the contact form only
  // (forms.booking.enabled below), so the /booking route stays 404.
  pages: ['home', 'about', 'services', 'gallery', 'projects', 'contact', 'blog'],
  homeSections: [
    { type: 'hero',         variant: 'full-image-overlay' },
    { type: 'stats',        variant: 'default', label: 'Built On Results' },
    { type: 'faq',        variant: 'default', label: 'Common Question' },
    { type: 'services',     variant: 'cards', label: 'Our Services' },
    { type: 'process',      variant: 'default', label: 'Our Process' },
    { type: 'gallery',      variant: 'masonry', label: 'Gallery' },
    { type: 'before-after', variant: 'slider', label: 'Before & After' },
    { type: 'projects',     variant: 'featured', label: 'Our Projects' },
    { type: 'testimonials', variant: 'slider', label: 'What Our Clients Say' },
    { type: 'cta',          variant: 'quote' },
  ],
  // No separate plain "Contact" entry: with booking disabled there is only
  // one page (/contact) to reach it through, and Header/Footer/MobileMenu all
  // key nav items by href — two entries pointing at the same URL would
  // collide (see law-firm.ts, which hit exactly this).
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    // Gallery and Projects are different things and must not share a name:
    // Gallery is a wall of photos, Projects are individual jobs with their own
    // detail pages. Before Projects existed, Gallery borrowed the "Our
    // Projects" wording; it hands the name back here.
    { label: 'Our Projects', href: '/projects' },
    { label: 'Gallery', href: '/gallery' },
    // Blog is opt-in per client — uncomment this together with 'blog' in
    // `pages` above to enable /blog and /blog/[slug].
    { label: 'Blog', href: '/blog' },
    { label: 'Get a Free Quote', href: '/contact', highlight: true },
  ],
  editableSections: [
    'business_info', 'services', 'testimonials', 'gallery', 'projects', 'before_afters', 'seo',
  ],
  forms: {
    // project_type reuses the services select (FieldControl in
    // formSupport.tsx) — this template's "services" are its project types,
    // so the same list populates the dropdown without a second table.
    // budget_range is a fixed set of ranges, not backed by any table.
    contact: { fields: ['name', 'email', 'phone', 'project_type', 'budget_range', 'message'] },
    booking: { enabled: false, label: 'Request a Quote', fields: [] },
  },
  seo: {
    title: 'Construction Company Name | General Contractor',
    description: 'Quality construction and remodeling, built on time and on budget...',
    keywords: ['general contractor', 'construction company', 'remodeling'],
  },
  images: {},
  labels: { gallery: 'Gallery', projects: 'Our Projects' },
}
