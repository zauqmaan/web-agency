import type { TemplateConfig } from '@/types/template'

export const restaurantTemplate: TemplateConfig = {
  id: 'restaurant',
  name: 'Restaurant',
  description: 'Restaurants, cafes, and food businesses',
  // primary was #D4A574 — a pale tan that failed WCAG AA twice over: 2.23:1
  // under white button text, and 2.16:1 as link/ghost text on the cream
  // background. Both are the same constraint (primary vs a near-white
  // background), so no foreground-picking trick could have saved it — the
  // colour itself had to darken. #8B5A2B keeps the warm caramel character at
  // 5.84:1 and 5.67:1. See auditPalette() in src/lib/colors.ts.
  colors: {
    primary: '#8B5A2B', secondary: '#2C1810', accent: '#8B4513',
    background: '#FFFBF5', text: '#1A1A1A',
  },
  fonts: { heading: 'Playfair Display', body: 'Inter' },
  // Canonical route-segment keys — the public gate (isPageEnabled) matches these
  // against the folders under src/app/(site)/. The "Menu" wording a restaurant
  // wants is display-only and comes from `labels.services` below, so the key
  // stays 'services' even though the nav reads "Menu".
  pages: ['home', 'about', 'services', 'gallery', 'contact', 'booking'],
  homeSections: [
    { type: 'hero',         variant: 'full-image-overlay' },
    { type: 'about',        variant: 'split-image-text' },
    { type: 'services',     variant: 'menu-grid', label: 'Our Menu' },
    { type: 'gallery',      variant: 'masonry' },
    { type: 'testimonials', variant: 'slider' },
    { type: 'cta',          variant: 'reservation' },
    { type: 'map',          variant: 'embedded' },
  ],
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Menu', href: '/services' },
    { label: 'Contact', href: '/contact' },
    // Blog is opt-in per client — uncomment this together with 'blog' in
    // `pages` above to enable /blog and /blog/[slug].
    // { label: 'Blog', href: '/blog' },
    { label: 'Reserve', href: '/booking', highlight: true },
  ],
  editableSections: ['business_info', 'services', 'testimonials', 'gallery', 'team', 'seo'],
  forms: {
    contact: { fields: ['name', 'email', 'phone', 'message'] },
    booking: {
      enabled: true,
      label: 'Reserve a Table',
      fields: ['name', 'email', 'phone', 'date', 'time', 'guests', 'notes'],
    },
  },
  seo: {
    title: 'Restaurant Name | Fine Dining',
    description: 'Experience exquisite cuisine...',
    keywords: ['restaurant', 'fine dining', 'food'],
  },
  // .png, not the .jpg this pointed at before — that file never existed on disk,
  // so the hero silently fell through to its empty state.
  images: { hero: '/images/placeholders/restaurant-hero.png' },
  labels: { services: 'Menu', team: 'Our Chefs' },
}
