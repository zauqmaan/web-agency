/**
 * Row types mirroring supabase/schema.sql, in the same order.
 *
 * Fidelity rule: a column is `| null` unless the schema marks it NOT NULL or
 * PRIMARY KEY. Columns with a DEFAULT are still nullable in Postgres unless
 * NOT NULL is also present, so they are typed `| null` too. Optimistic types
 * here would turn a missing value into a runtime crash — see CLAUDE.md §6,
 * "handle empty data gracefully".
 */

/** Shape of business.working_hours (JSONB). Closed days carry null times. */
export interface WorkingHours {
  day: string
  open: string | null
  close: string | null
  closed: boolean
}

export interface Business {
  id: string
  name: string
  tagline: string | null
  description: string | null
  phone: string | null
  whatsapp: string | null
  email: string | null
  address: string | null
  city: string | null
  state: string | null
  zip: string | null
  country: string | null
  timezone: string | null
  logo_url: string | null
  favicon_url: string | null
  hero_image_url: string | null
  hero_image_alt: string | null
  about_image_url: string | null
  about_image_alt: string | null
  primary_color: string | null
  secondary_color: string | null
  accent_color: string | null
  background_color: string | null
  text_color: string | null
  facebook_url: string | null
  instagram_url: string | null
  twitter_url: string | null
  linkedin_url: string | null
  youtube_url: string | null
  tiktok_url: string | null
  google_maps_embed: string | null
  latitude: number | null
  longitude: number | null
  working_hours: WorkingHours[] | null
  notification_email: string | null
  template_id: string
  created_at: string | null
  updated_at: string | null
}

export interface Profile {
  id: string
  business_id: string | null
  full_name: string | null
  role: 'admin' | 'editor' | null
  created_at: string | null
}

export interface Service {
  id: string
  business_id: string | null
  title: string
  slug: string
  description: string | null
  long_description: string | null
  price: string | null
  price_numeric: number | null
  duration: string | null
  image_url: string | null
  category: string | null
  featured: boolean | null
  is_published: boolean | null
  sort_order: number | null
  created_at: string | null
  updated_at: string | null
}

export interface Testimonial {
  id: string
  business_id: string | null
  name: string
  rating: number | null
  text: string
  image_url: string | null
  service: string | null
  featured: boolean | null
  sort_order: number | null
  created_at: string | null
}

export interface Team {
  id: string
  business_id: string | null
  name: string
  role: string | null
  bio: string | null
  image_url: string | null
  email: string | null
  // Same six columns as Business, deliberately named identically so
  // SOCIAL_FIELDS can index either row — see components/ui/SocialIcon.tsx.
  facebook_url: string | null
  instagram_url: string | null
  twitter_url: string | null
  linkedin_url: string | null
  youtube_url: string | null
  tiktok_url: string | null
  sort_order: number | null
  created_at: string | null
}

export interface GalleryItem {
  id: string
  business_id: string | null
  image_url: string
  alt_text: string | null
  category: string | null
  sort_order: number | null
  created_at: string | null
}

/** Shape of projects.images (JSONB). alt is required, not optional — every
 *  image needs real alt text (CLAUDE.md §6), and the form enforces it. */
export interface ProjectImage {
  url: string
  alt: string
}

/**
 * One portfolio project. Distinct from GalleryItem: a gallery row is a single
 * image, a project is a piece of work with its own detail page.
 *
 * `service_ids` holds ids into `services` rather than a join table — see
 * migration 0006 for why, and note the consequence: an id can outlive the
 * service it points at, so consumers resolve against the live list and drop
 * anything missing rather than assuming every id still resolves.
 */
export interface Project {
  id: string
  business_id: string | null
  title: string
  slug: string
  category: string | null
  client_name: string | null
  location: string | null
  /** DATE column — 'YYYY-MM-DD', no time component. */
  completed_on: string | null
  description: string | null
  long_description: string | null
  cover_image_url: string | null
  cover_image_alt: string | null
  images: ProjectImage[] | null
  service_ids: string[] | null
  project_url: string | null
  is_published: boolean | null
  sort_order: number | null
  created_at: string | null
  updated_at: string | null
}

export interface FormSubmission {
  id: string
  business_id: string | null
  form_type: 'contact' | 'booking'
  data: Record<string, unknown>
  is_read: boolean | null
  is_spam: boolean | null
  email_sent: boolean | null
  ip_hash: string | null
  created_at: string | null
}

export interface SeoSettings {
  id: string
  business_id: string | null
  home_title: string | null
  home_description: string | null
  home_keywords: string[] | null
  about_title: string | null
  about_description: string | null
  services_title: string | null
  services_description: string | null
  contact_title: string | null
  contact_description: string | null
  og_image_url: string | null
  google_site_verification: string | null
  google_analytics_id: string | null
  created_at: string | null
  updated_at: string | null
}

export interface Faq {
  id: string
  business_id: string | null
  question: string
  answer: string
  sort_order: number | null
  created_at: string | null
}

export interface BeforeAfter {
  id: string
  business_id: string | null
  before_image_url: string
  after_image_url: string
  title: string | null
  description: string | null
  sort_order: number | null
  created_at: string | null
}

export interface Stat {
  id: string
  business_id: string | null
  label: string
  /** NUMERIC in Postgres — the count-up animation interpolates it, so anything
   *  non-numeric around the figure belongs in prefix/suffix. */
  value: number
  prefix: string | null
  suffix: string | null
  sort_order: number | null
  created_at: string | null
}

export interface ProcessStep {
  id: string
  business_id: string | null
  title: string
  description: string | null
  sort_order: number | null
  created_at: string | null
}

export interface Feature {
  id: string
  business_id: string | null
  title: string
  description: string | null
  /** Name from the curated allowlist in FeaturesList.tsx, not an arbitrary
   *  lucide export. Unknown values fall back to a check mark. */
  icon: string | null
  sort_order: number | null
  created_at: string | null
}

export interface Page {
  id: string
  business_id: string | null
  title: string
  slug: string
  content: unknown[] | null
  is_published: boolean | null
  sort_order: number | null
  created_at: string | null
  updated_at: string | null
}

export interface Post {
  id: string
  business_id: string | null
  title: string
  slug: string
  excerpt: string | null
  /** Markdown. */
  content: string | null
  cover_image_url: string | null
  cover_image_alt: string | null
  category: string | null
  author_name: string | null
  is_published: boolean | null
  published_at: string | null
  seo_title: string | null
  seo_description: string | null
  created_at: string | null
  updated_at: string | null
}
