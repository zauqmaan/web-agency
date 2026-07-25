import type { TemplateConfig } from '@/types/template'

export const salonTemplate: TemplateConfig = {
  id: 'salon',
  name: 'Salon',
  description: 'Hair salons, barbershops, and beauty studios',
  // Gold reads as jewellery-bright at full saturation, which fails white-on-gold
  // badly (a raw #D4AF37 sits under 3:1 against white). Darkened to an antique
  // gold that still reads warm and metallic but clears AA at 5.1:1 for both
  // white-on-primary and primary-on-background. Accent is a deeper bronze so a
  // badge or highlight doesn't collide visually with the primary buttons.
  // Verified with auditPalette() in src/lib/colors.ts.
  colors: {
    primary: '#82661D', secondary: '#0B1B33', accent: '#6B4E0C',
    background: '#FBF8F1', text: '#1A1A14',
  },
  fonts: { heading: 'Playfair Display', body: 'Inter' },
  pages: ['home', 'about', 'services', 'gallery', 'contact', 'booking'],
  homeSections: [
    { type: 'hero',         variant: 'split-image-text' },
    { type: 'services',     variant: 'pricing-cards', label: 'Our Services' },
    { type: 'before-after', variant: 'slider', label: 'Transformations' },
    { type: 'gallery',      variant: 'grid' },
    { type: 'testimonials', variant: 'cards' },
    { type: 'team',         variant: 'cards', label: 'Our Stylists' },
    { type: 'cta',          variant: 'booking' },
  ],
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Contact', href: '/contact' },
    // Blog is opt-in per client — uncomment this together with 'blog' in
    // `pages` above to enable /blog and /blog/[slug].
    // { label: 'Blog', href: '/blog' },
    { label: 'Book Now', href: '/booking', highlight: true },
  ],
  editableSections: [
    'business_info', 'services', 'testimonials', 'gallery', 'team', 'before_afters', 'seo',
  ],
  forms: {
    contact: { fields: ['name', 'email', 'phone', 'message'] },
    booking: {
      enabled: true,
      label: 'Book an Appointment',
      fields: ['name', 'email', 'phone', 'service', 'stylist', 'date', 'time', 'notes'],
    },
  },
  seo: {
    title: 'Salon Name | Hair & Beauty Studio',
    description: 'Colour, cut and styling from a team that trained for it...',
    keywords: ['hair salon', 'hair colour', 'balayage', 'stylist'],
  },
  images: {},
  labels: { services: 'Services', team: 'Our Stylists' },
}
