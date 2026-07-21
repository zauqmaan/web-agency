import type { TemplateConfig } from '@/types/template'

export const restaurantTemplate: TemplateConfig = {
  id: 'restaurant',
  name: 'Restaurant',
  description: 'Restaurants, cafes, and food businesses',
  colors: {
    primary: '#D4A574', secondary: '#2C1810', accent: '#8B4513',
    background: '#FFFBF5', text: '#1A1A1A',
  },
  fonts: { heading: 'Playfair Display', body: 'Inter' },
  pages: ['home', 'about', 'menu', 'gallery', 'contact', 'booking'],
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
  images: { hero: '/images/placeholders/restaurant-hero.jpg' },
  labels: { services: 'Menu', team: 'Our Chefs' },
}
