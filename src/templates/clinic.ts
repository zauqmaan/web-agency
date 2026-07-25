import type { TemplateConfig } from '@/types/template'

export const clinicTemplate: TemplateConfig = {
  id: 'clinic',
  name: 'Clinic',
  description: 'Medical clinics, dental practices, and healthcare providers',
  // A calm, trustworthy blue rather than a clinical/cold one — darkened just
  // enough off a bright sky blue to clear white-on-primary at 6.1:1 (a raw
  // #3B82F6-style blue sits closer to 3.7:1 and fails). Accent is a muted
  // teal so it reads as "healthcare" without competing with primary buttons.
  // Verified with auditPalette() in src/lib/colors.ts.
  colors: {
    primary: '#2563A8', secondary: '#0F2A43', accent: '#0E7490',
    background: '#F7FAFC', text: '#14213D',
  },
  fonts: { heading: 'Inter', body: 'Inter' },
  pages: ['home', 'about', 'services', 'contact', 'booking'],
  homeSections: [
    { type: 'hero',     variant: 'split-image-text' },
    { type: 'features', variant: 'list' },
    { type: 'services', variant: 'cards', label: 'Our Treatments' },
    { type: 'team',     variant: 'cards', label: 'Our Doctors' },
    { type: 'stats',    variant: 'default', label: 'Care you can count on' },
    { type: 'faq',      variant: 'default' },
    { type: 'cta',      variant: 'booking', label: 'Schedule an Appointment' },
    { type: 'map',      variant: 'embedded', label: 'Visit Us' },
  ],
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Treatments', href: '/services' },
    { label: 'Contact', href: '/contact' },
    // Blog is opt-in per client — uncomment this together with 'blog' in
    // `pages` above to enable /blog and /blog/[slug].
    // { label: 'Health Tips', href: '/blog' },
    { label: 'Book Appointment', href: '/booking', highlight: true },
  ],
  editableSections: ['business_info', 'services', 'testimonials', 'team', 'faqs', 'seo'],
  forms: {
    contact: { fields: ['name', 'email', 'phone', 'message'] },
    booking: {
      enabled: true,
      label: 'Book an Appointment',
      fields: ['name', 'email', 'phone', 'service', 'date', 'time', 'notes'],
    },
  },
  seo: {
    title: 'Clinic Name | Trusted Healthcare',
    description: 'Compassionate, evidence-based care from a team you can trust...',
    keywords: ['medical clinic', 'family doctor', 'healthcare provider'],
  },
  images: {},
  labels: { services: 'Treatments', team: 'Our Doctors' },
}
