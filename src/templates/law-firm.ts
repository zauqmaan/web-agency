import type { TemplateConfig } from '@/types/template'

export const lawFirmTemplate: TemplateConfig = {
  id: 'law-firm',
  name: 'Law Firm',
  description: 'Law firms, attorneys, and legal practices',
  // Deep navy carries the "authoritative" brief on its own — both primary and
  // secondary are already dark enough that white text clears AA by a wide
  // margin. Gold is darkened off a bright brass to an antique tone so it
  // still reads as text (badges, the "Accent on background" pairing) at
  // 5.7:1, the same move restaurant's primary and salon's gold needed.
  // Verified with auditPalette() in src/lib/colors.ts.
  colors: {
    primary: '#16233F', secondary: '#0B1220', accent: '#7A5D12',
    background: '#F7F6F2', text: '#111827',
  },
  fonts: { heading: 'Playfair Display', body: 'Inter' },
  // No 'booking' — the firm takes consultations through the contact form
  // only (forms.booking.enabled below), so the /booking route stays 404.
  // 'blog' is deliberately absent — it is an opt-in feature per client, not
  // default-on. Add 'blog' here and uncomment the nav entry below to enable it;
  // templates that omit the key 404 /blog and /blog/[slug] cleanly
  // (isPageEnabled in src/templates/index.ts).
  pages: ['home', 'about', 'services', 'contact'],
  homeSections: [
    { type: 'hero',         variant: 'full-image-overlay' },
    { type: 'stats',        variant: 'default', label: 'Proven Results' },
    { type: 'services',     variant: 'cards', label: 'Practice Areas' },
    { type: 'process',      variant: 'default', label: 'How We Work' },
    { type: 'team',         variant: 'cards', label: 'Our Attorneys' },
    { type: 'testimonials', variant: 'cards', label: 'What Our Clients Say' },
    { type: 'faq',          variant: 'default' },
    { type: 'cta',          variant: 'consultation' },
    { type: 'map',          variant: 'embedded', label: 'Visit Our Office' },
  ],
  // No separate plain "Contact" entry: with booking disabled there is only
  // one page (/contact) to reach it through, and Header/Footer/MobileMenu all
  // key nav items by href — two entries pointing at the same URL would collide.
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Practice Areas', href: '/services' },
    // Available, not enabled — uncomment together with 'blog' in `pages` above.
    // { label: 'Insights', href: '/blog' },
    { label: 'Free Consultation', href: '/contact', highlight: true },
  ],
  editableSections: ['business_info', 'services', 'testimonials', 'team', 'faqs', 'blog', 'seo'],
  forms: {
    // case_type reuses the services select (FieldControl in formSupport.tsx)
    // — this template's "services" are its practice areas, so the same list
    // populates the dropdown without a second table.
    contact: { fields: ['name', 'email', 'phone', 'case_type', 'message'] },
    booking: { enabled: false, label: 'Schedule a Consultation', fields: [] },
  },
  seo: {
    title: 'Law Firm Name | Trusted Legal Counsel',
    description: 'Experienced attorneys fighting for the outcome you deserve...',
    keywords: ['law firm', 'attorney', 'legal counsel'],
  },
  images: {},
  labels: { services: 'Practice Areas', team: 'Our Attorneys', blog: 'Insights' },
}
