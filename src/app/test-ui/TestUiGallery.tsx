'use client'

// TODO: DELETE BEFORE LAUNCH — see page.tsx.
import { useState } from 'react'
import Footer from '@/components/layout/Footer'
import Header from '@/components/layout/Header'
import MobileMenu from '@/components/layout/MobileMenu'
import AboutSection from '@/components/sections/AboutSection'
import BeforeAfter from '@/components/sections/BeforeAfter'
import BookingForm from '@/components/sections/BookingForm'
import ContactForm from '@/components/sections/ContactForm'
import CTASection from '@/components/sections/CTASection'
import FeaturesList from '@/components/sections/FeaturesList'
import PricingTable from '@/components/sections/PricingTable'
import ProcessSteps from '@/components/sections/ProcessSteps'
import FAQSection from '@/components/sections/FAQSection'
import Gallery from '@/components/sections/Gallery'
import MapSection, { extractMapEmbedUrl } from '@/components/sections/MapSection'
import TeamGrid from '@/components/sections/TeamGrid'
import Hero from '@/components/sections/Hero'
import ImageUpload, { type ImageUploadValue } from '@/components/dashboard/ImageUpload'
import SortableList from '@/components/dashboard/SortableList'
import ServiceDetail from '@/components/sections/ServiceDetail'
import ServicesGrid from '@/components/sections/ServicesGrid'
import StatsSection from '@/components/sections/StatsSection'
import TestimonialsSlider from '@/components/sections/TestimonialsSlider'
import Accordion from '@/components/ui/Accordion'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Input from '@/components/ui/Input'
import Loader from '@/components/ui/Loader'
import Modal from '@/components/ui/Modal'
import Select from '@/components/ui/Select'
import Textarea from '@/components/ui/Textarea'
import { auditPalette, resolveColors } from '@/lib/colors'
import { restaurantTemplate } from '@/templates/restaurant'
import type { ButtonSize, ButtonVariant } from '@/components/ui/Button'
import type { BadgeVariant } from '@/components/ui/Badge'
import type { CardVariant } from '@/components/ui/Card'
import type {
  Business,
  Faq,
  GalleryItem,
  Service,
  Stat,
  Team,
  Testimonial,
  BeforeAfter as BeforeAfterRow,
  ProcessStep,
  Feature,
} from '@/types/database'
import type { BrandColors, NavItem, SiteData } from '@/types/template'

const buttonVariants: ButtonVariant[] = ['primary', 'secondary', 'outline', 'ghost']
const buttonSizes: ButtonSize[] = ['sm', 'md', 'lg']
const badgeVariants: BadgeVariant[] = [
  'primary',
  'secondary',
  'accent',
  'neutral',
  'success',
  'warning',
  'error',
]
const cardVariants: CardVariant[] = ['bordered', 'elevated', 'flat']

/* Two palettes, applied to identical markup. The left is the restaurant
 * template resolved through the real resolveColors() path; the right is an
 * invented palette standing in for a different client's database values. */
const restaurantColors = resolveColors(restaurantTemplate, null)

const salonColors: BrandColors = {
  primary: '#7C3AED',
  secondary: '#1E1B4B',
  // was #DB2777 — 4.19:1 on this background, a near-miss AA failure for
  // `text-accent`. Darkened to 5.50:1.
  accent: '#BE185D',
  background: '#F5F3FF',
  text: '#1E1B4B',
}

/* Mock rows standing in for the database. Every field starts null so the two
 * fixtures below differ only in what they deliberately fill in — the sparse one
 * is the real test, since a brand-new deployment looks exactly like it. */
const baseBusiness: Business = {
  id: 'demo',
  name: '',
  tagline: null,
  description: null,
  phone: null,
  whatsapp: null,
  email: null,
  address: null,
  city: null,
  state: null,
  zip: null,
  country: null,
  timezone: null,
  logo_url: null,
  favicon_url: null,
  // Left null in both fixtures so the template-fallback and gradient paths are
  // the ones on screen; the database-first branch is one ?? above them.
  hero_image_url: null,
  hero_image_alt: null,
  about_image_url: null,
  about_image_alt: null,
  primary_color: null,
  secondary_color: null,
  accent_color: null,
  background_color: null,
  text_color: null,
  facebook_url: null,
  instagram_url: null,
  twitter_url: null,
  linkedin_url: null,
  youtube_url: null,
  tiktok_url: null,
  google_maps_embed: null,
  latitude: null,
  longitude: null,
  working_hours: null,
  notification_email: null,
  template_id: 'restaurant',
  created_at: null,
  updated_at: null,
}

/** Fully populated: logo, every social, a full week of hours. */
const fullBusiness: Business = {
  ...baseBusiness,
  name: 'Bella Cucina',
  tagline: 'Handmade pasta, wood-fired since 1994',
  // Two paragraphs separated by a blank line, to exercise the split.
  description:
    'We have been rolling pasta by hand in the same small kitchen since 1994. Everything on the menu starts with produce bought that morning, and nothing sits under a lamp.\n\nThe dining room seats thirty-two. We do not rush tables, and we would rather turn one away than serve it badly.',
  phone: '+44 20 7946 0821',
  email: 'hello@bellacucina.example',
  address: '18 Rosemary Lane',
  city: 'London',
  zip: 'EC1V 9HQ',
  country: 'UK',
  logo_url: '/images/placeholders/logo.png',
  facebook_url: 'https://facebook.com/example',
  instagram_url: 'https://instagram.com/example',
  twitter_url: 'https://x.com/example',
  youtube_url: 'https://youtube.com/@example',
  // The exact shape Google's "Share → Embed a map" button copies.
  google_maps_embed:
    '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2482.29" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy"></iframe>',
  working_hours: [
    { day: 'monday', open: null, close: null, closed: true },
    { day: 'tuesday', open: '17:00', close: '23:00', closed: false },
    { day: 'wednesday', open: '17:00', close: '23:00', closed: false },
    { day: 'thursday', open: '17:00', close: '23:00', closed: false },
    { day: 'friday', open: '12:00', close: '00:00', closed: false },
    { day: 'saturday', open: '12:00', close: '00:00', closed: false },
    { day: 'sunday', open: '12:00', close: '21:00', closed: false },
  ],
}

/** Name only — no logo, no socials, no hours, no address. What day one of a
 *  new client's deployment actually looks like. */
const sparseBusiness: Business = {
  ...baseBusiness,
  name: 'Glow Salon',
  template_id: 'salon',
}

/** Empty SiteData wrapper — sections take the whole bundle, and only `business`
 *  is populated here since Hero is the only section implemented so far. */
function siteData(
  business: Business,
  stats: Stat[] = [],
  services: Service[] = [],
  testimonials: Testimonial[] = [],
  gallery: GalleryItem[] = [],
  team: Team[] = [],
  faqs: Faq[] = [],
  beforeAfters: BeforeAfterRow[] = [],
  processSteps: ProcessStep[] = [],
  features: Feature[] = []
): SiteData {
  return {
    business,
    services,
    testimonials,
    team,
    gallery,
    faqs,
    before_afters: beforeAfters,
    // Projects aren't exercised by this gallery — the module has its own
    // dashboard preview — so the shape is satisfied with an empty list.
    projects: [],
    stats,
    process_steps: processSteps,
    features,
  }
}

/** Deliberately mixed: a big round number, a decimal, a currency prefix and a
 *  plain count — so formatting, prefixes and suffixes all get exercised. */
const demoStats: Stat[] = [
  { id: 's1', business_id: null, label: 'Covers served', value: 128000, prefix: null, suffix: '+', sort_order: 0, created_at: null },
  { id: 's2', business_id: null, label: 'Average rating', value: 4.9, prefix: null, suffix: '/5', sort_order: 1, created_at: null },
  { id: 's3', business_id: null, label: 'Years open', value: 31, prefix: null, suffix: null, sort_order: 2, created_at: null },
  { id: 's4', business_id: null, label: 'Set menu from', value: 24, prefix: '£', suffix: null, sort_order: 3, created_at: null },
]

/** Mixed on purpose: two categories plus one uncategorised row, a featured
 *  flag, a service with no price, and one with neither image nor duration — so
 *  every conditional branch in ServicesGrid gets exercised. */
const baseService: Service = {
  id: '',
  business_id: null,
  title: '',
  slug: '',
  description: null,
  long_description: null,
  price: null,
  price_numeric: null,
  duration: null,
  image_url: null,
  category: null,
  featured: null,
  is_published: true,
  sort_order: 0,
  created_at: null,
  updated_at: null,
}

const demoServices: Service[] = [
  {
    ...baseService,
    id: 'sv0',
    title: 'Sourdough focaccia',
    slug: 'sourdough-focaccia',
    description: 'Rosemary, sea salt, cold-pressed oil.',
    price: '£6',
    sort_order: 0,
  },
  {
    ...baseService,
    id: 'sv1',
    title: 'Tagliatelle al ragù',
    slug: 'tagliatelle-al-ragu',
    description: 'Eight-hour beef and pork ragù, hand-cut tagliatelle.',
    long_description:
      'The ragù goes on at six in the morning and comes off at two. Beef shin and pork shoulder, soffritto, a splash of milk at the end the way it is done in Bologna.\n\nThe pasta is rolled and cut to order. If you want it without the meat, ask — we keep a mushroom version back.',
    price: '£18',
    duration: '25 min',
    category: 'Primi',
    featured: true,
    image_url: '/images/placeholders/restaurant-hero.png',
    sort_order: 1,
  },
  {
    ...baseService,
    id: 'sv2',
    title: 'Cacio e pepe',
    slug: 'cacio-e-pepe',
    description: 'Pecorino romano, black pepper, nothing else.',
    price: '£15',
    duration: '15 min',
    category: 'Primi',
    sort_order: 2,
  },
  {
    ...baseService,
    id: 'sv3',
    title: 'Bistecca alla fiorentina',
    slug: 'bistecca-alla-fiorentina',
    description: 'Wood-fired, dry-aged, for two to share.',
    price: '£62',
    duration: '40 min',
    category: 'Secondi',
    image_url: '/images/placeholders/restaurant-hero.png',
    sort_order: 3,
  },
  {
    ...baseService,
    id: 'sv4',
    title: 'Chef’s table',
    slug: 'chefs-table',
    description: 'Six courses at the pass. No fixed price — it depends on the market.',
    category: 'Secondi',
    sort_order: 4,
  },
]

/** Mixed on purpose: a missing rating, a missing photo, a missing service, a
 *  long quote and a short one — every conditional in the card gets exercised. */
const demoTestimonials: Testimonial[] = [
  {
    id: 't1',
    business_id: null,
    name: 'Priya Raghunathan',
    rating: 5,
    text: 'We booked the back room for my father’s seventieth and they handled every detail — including a last-minute gluten-free change for two guests — without once making it feel like an imposition. The ragù is worth the trip on its own.',
    image_url: '/images/placeholders/logo.png',
    service: 'Private dining',
    featured: true,
    sort_order: 0,
    created_at: null,
  },
  {
    id: 't2',
    business_id: null,
    name: 'Tom Whitfield',
    rating: 4,
    text: 'Best cacio e pepe outside Rome. Service was slow on a Saturday but the food more than made up for it.',
    image_url: null,
    service: null,
    featured: null,
    sort_order: 1,
    created_at: null,
  },
  {
    id: 't3',
    business_id: null,
    name: 'Alex Moreau',
    // No rating — the stars row is skipped entirely rather than showing zero.
    rating: null,
    text: 'Thirty years in and it has never once coasted.',
    image_url: null,
    service: 'Regular',
    featured: null,
    sort_order: 2,
    created_at: null,
  },
]

/** Seven so the masonry span cycle (five long) visibly wraps. One row has no
 *  alt_text, to exercise the generated fallback label. */
const demoGallery: GalleryItem[] = Array.from({ length: 7 }, (_, index) => ({
  id: `g${index}`,
  business_id: null,
  image_url: '/images/placeholders/restaurant-hero.png',
  alt_text:
    index === 3 ? null : `Dining room detail, photograph ${index + 1}`,
  category: index % 2 === 0 ? 'Interior' : 'Food',
  sort_order: index,
  created_at: null,
}))

/** One member with no photo, one with no contact links — both conditionals. */
const demoTeam: Team[] = [
  {
    id: 'tm1',
    business_id: null,
    name: 'Giulia Marchetti',
    role: 'Head chef',
    bio: 'Trained in Bologna, back home since 2011. Runs the pass six nights a week.',
    image_url: '/images/placeholders/logo.png',
    email: 'giulia@bellacucina.example',
    // Several networks at once, to check the contact row wraps rather than
    // overflowing the card.
    facebook_url: 'https://facebook.com/example',
    instagram_url: 'https://instagram.com/example',
    twitter_url: null,
    linkedin_url: 'https://linkedin.com/in/example',
    youtube_url: null,
    tiktok_url: 'https://tiktok.com/@example',
    sort_order: 0,
    created_at: null,
  },
  {
    id: 'tm2',
    business_id: null,
    name: 'Marco Bellandi',
    role: 'Sommelier',
    bio: null,
    image_url: null,
    email: 'marco@bellacucina.example',
    // One network only — the common case.
    facebook_url: null,
    instagram_url: 'https://instagram.com/example',
    twitter_url: null,
    linkedin_url: null,
    youtube_url: null,
    tiktok_url: null,
    sort_order: 1,
    created_at: null,
  },
  {
    id: 'tm3',
    business_id: null,
    name: 'Aisha Nkemelu',
    role: 'Pastry',
    bio: 'Everything sweet that leaves this kitchen.',
    image_url: null,
    email: null,
    // No email and no socials — the card must render with no contact row.
    facebook_url: null,
    instagram_url: null,
    twitter_url: null,
    linkedin_url: null,
    youtube_url: null,
    tiktok_url: null,
    sort_order: 2,
    created_at: null,
  },
]

/** One answer has two paragraphs, to exercise the blank-line split. */
const demoFaqs: Faq[] = [
  {
    id: 'f1',
    business_id: null,
    question: 'Do you take reservations?',
    answer:
      'Yes, and we recommend them Thursday through Sunday.\n\nWe hold a handful of bar seats for walk-ins every night, so it is always worth asking.',
    sort_order: 0,
    created_at: null,
  },
  {
    id: 'f2',
    business_id: null,
    question: 'Can you accommodate dietary requirements?',
    answer:
      'Gluten-free, vegetarian and most allergies, with separate preparation for serious ones. Tell us when you book so the kitchen can plan properly.',
    sort_order: 1,
    created_at: null,
  },
  {
    id: 'f3',
    business_id: null,
    question: 'Is the restaurant wheelchair accessible?',
    answer: 'The dining room, bar and accessible bathroom are all step-free from the street.',
    sort_order: 2,
    created_at: null,
  },
]

/** Hostile and malformed inputs for the map sanitiser, alongside the two shapes
 *  a real client actually pastes. */
const mapSanitiserCases: [string, string][] = [
  [
    '<iframe src="https://www.google.com/maps/embed?pb=!1m18" loading="lazy"></iframe>',
    'the real embed snippet',
  ],
  ['https://www.google.co.uk/maps/embed?pb=!1m18', 'bare URL, non-.com Google domain'],
  [
    '<iframe src="https://www.google.com/maps/embed?pb=1"></iframe><script>alert(1)</script>',
    'script smuggled alongside a valid iframe',
  ],
  ['<iframe src="https://google.com.attacker.net/maps/embed"></iframe>', 'lookalike hostname'],
  ['<iframe src="javascript:alert(document.cookie)"></iframe>', 'javascript: scheme'],
  ['<iframe src="http://www.google.com/maps/embed?pb=1"></iframe>', 'http, not https'],
  ['<iframe src="https://www.google.com/search?q=x"></iframe>', 'Google host, wrong path'],
  ['<img src=x onerror="alert(1)">', 'no iframe at all'],
]

/** One pair with a caption, one with neither title nor description. */
const demoBeforeAfters: BeforeAfterRow[] = [
  {
    id: 'ba1',
    business_id: null,
    before_image_url: '/images/placeholders/logo.png',
    after_image_url: '/images/placeholders/restaurant-hero.png',
    title: 'Dining room refit',
    description: 'Six weeks, closed Mondays only.',
    sort_order: 0,
    created_at: null,
  },
  {
    id: 'ba2',
    business_id: null,
    before_image_url: '/images/placeholders/restaurant-hero.png',
    after_image_url: '/images/placeholders/logo.png',
    title: null,
    description: null,
    sort_order: 1,
    created_at: null,
  },
]

const demoProcessSteps: ProcessStep[] = [
  {
    id: 'ps1',
    business_id: null,
    title: 'Get in touch',
    description: 'Call or send the form. We reply the same working day.',
    sort_order: 0,
    created_at: null,
  },
  {
    id: 'ps2',
    business_id: null,
    title: 'We visit',
    description: 'A proper look at the space, at a time that suits you.',
    sort_order: 1,
    created_at: null,
  },
  {
    id: 'ps3',
    business_id: null,
    title: 'Fixed quote',
    // No description — the step still renders.
    description: null,
    sort_order: 2,
    created_at: null,
  },
  {
    id: 'ps4',
    business_id: null,
    title: 'We get to work',
    description: 'Booked in for a date you choose, with no deposit taken up front.',
    sort_order: 3,
    created_at: null,
  },
]

/** One icon name deliberately not in the allowlist, to prove the fallback. */
const demoFeatures: Feature[] = [
  {
    id: 'fe1',
    business_id: null,
    title: 'Fully insured',
    description: 'Public liability to £5m, certificate on request.',
    icon: 'shield',
    sort_order: 0,
    created_at: null,
  },
  {
    id: 'fe2',
    business_id: null,
    title: 'Same-day replies',
    description: 'Every enquiry answered within working hours.',
    icon: 'clock',
    sort_order: 1,
    created_at: null,
  },
  {
    id: 'fe3',
    business_id: null,
    title: 'No call-out charge',
    description: null,
    icon: 'wallet',
    sort_order: 2,
    created_at: null,
  },
  {
    id: 'fe4',
    business_id: null,
    title: 'Unknown icon name',
    description: 'icon="not-a-real-icon" — falls back to a check mark.',
    icon: 'not-a-real-icon',
    sort_order: 3,
    created_at: null,
  },
]

const salonNav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Treatments', href: '/services' },
  { label: 'Contact', href: '/contact' },
  { label: 'Book Now', href: '/booking', highlight: true },
]

/** Turns a resolved palette into the inline --brand-* style the root layout
 *  applies to <body>. Scoping it to a div instead is what lets one page show
 *  two themes at once. */
function brandStyle(colors: BrandColors): React.CSSProperties {
  return {
    '--brand-primary': colors.primary,
    '--brand-secondary': colors.secondary,
    '--brand-accent': colors.accent,
    '--brand-background': colors.background,
    '--brand-text': colors.text,
  } as React.CSSProperties
}

// TEMPORARY — remove once the Services CRUD page (6.5) wires ImageUpload and
// SortableList into a real form. See src/components/dashboard/ImageUpload.tsx
// and SortableList.tsx.
interface DemoSortableItem {
  id: string
  title: string
}

const initialDemoItems: DemoSortableItem[] = [
  { id: 'd1', title: 'Sourdough focaccia' },
  { id: 'd2', title: 'Tagliatelle al ragù' },
  { id: 'd3', title: 'Cacio e pepe' },
  { id: 'd4', title: 'Bistecca alla fiorentina' },
]

/** Neutral (slate) styling on purpose — mirrors src/app/dashboard/(protected),
 *  which never uses the brand tokens the rest of this page is built to show off. */
function DashboardComponentsPreview() {
  const [imageValue, setImageValue] = useState<ImageUploadValue | null>(null)
  const [items, setItems] = useState(initialDemoItems)
  const [lastOrder, setLastOrder] = useState<string[] | null>(null)

  async function handleReorder(orderedIds: string[]) {
    // No real table backs this demo — persistence is mocked with a short
    // delay so the "saving" state is visible before the list settles.
    await new Promise((resolve) => setTimeout(resolve, 400))
    setItems((current) =>
      orderedIds
        .map((id) => current.find((item) => item.id === id))
        .filter((item): item is DemoSortableItem => Boolean(item))
    )
    setLastOrder(orderedIds)
  }

  return (
    <section className="mb-12 rounded-xl border border-slate-300 bg-slate-50 p-6">
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <h2 className="text-xl font-bold text-slate-900">Dashboard components (temporary)</h2>
        <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-900">
          remove after Services CRUD (6.5) wires these in
        </span>
      </div>
      <p className="mb-6 max-w-3xl text-sm text-slate-600">
        Neutral admin styling on purpose — the dashboard never uses the brand columns below.
        ImageUpload needs an authenticated session to actually reach Storage: sign in at{' '}
        <code className="font-mono">/dashboard/login</code> in this browser first, then come back
        here — the session cookie is shared across the whole site.
      </p>

      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <p className="mb-3 font-mono text-xs tracking-wide text-slate-500 uppercase">
            ImageUpload
          </p>
          <ImageUpload
            entityType="test-ui-demo"
            value={imageValue}
            onChange={setImageValue}
            label="Demo image"
          />
          <p className="mt-3 text-xs text-slate-500">
            Committed value: {imageValue ? imageValue.url : 'null'}
          </p>
        </div>

        <div>
          <p className="mb-3 font-mono text-xs tracking-wide text-slate-500 uppercase">
            SortableList
          </p>
          <SortableList
            items={items}
            renderItem={(item) => <span className="text-sm text-slate-800">{item.title}</span>}
            onReorder={handleReorder}
          />
          <p className="mt-3 text-xs text-slate-500">
            Last persisted order:{' '}
            {lastOrder ? lastOrder.join(', ') : '(none yet — drag a row, or use the arrows)'}
          </p>
        </div>
      </div>
    </section>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-text/10 py-8">
      <h3 className="mb-5 text-lg font-semibold text-text">{title}</h3>
      {children}
    </section>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <p className="mb-2 font-mono text-xs tracking-wide text-text/50 uppercase">{label}</p>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  )
}

/**
 * WCAG AA report for a palette. The pairings come from auditPalette() rather
 * than being listed here, so this page and the dashboard colour picker check
 * exactly the same things.
 */
function ContrastReport({ colors }: { colors: BrandColors }) {
  const pairings = auditPalette(colors)
  const failures = pairings.filter((pairing) => !pairing.passes).length

  return (
    <Card variant="flat" padding="sm">
      <div className="mb-2 flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-text">WCAG AA contrast</p>
        <Badge variant={failures === 0 ? 'success' : 'error'}>
          {failures === 0 ? `${pairings.length}/${pairings.length} pass` : `${failures} failing`}
        </Badge>
      </div>
      <ul className="text-sm">
        {pairings.map((pairing) => (
          <li key={pairing.label} className="flex items-baseline justify-between gap-3 py-1">
            <span className="text-text/80">{pairing.label}</span>
            <span className="flex items-center gap-2 whitespace-nowrap">
              <span className="font-mono text-text/60">
                {pairing.ratio === null ? 'unparseable' : `${pairing.ratio.toFixed(2)}:1`}
              </span>
              <Badge variant={pairing.passes ? 'success' : 'error'}>
                {pairing.passes ? 'AA' : 'fails AA'}
              </Badge>
            </span>
          </li>
        ))}
      </ul>
    </Card>
  )
}

/**
 * Every component, every variant. Rendered twice under different palettes with
 * no props changed between the two — that identity is the thing being proved.
 */
function ComponentShowcase({
  business,
  nav,
  colors,
  templateImages,
  stats = [],
  services = [],
  testimonials = [],
  gallery = [],
  team = [],
  faqs = [],
  beforeAfters = [],
  processSteps = [],
  features = [],
}: {
  business: Business
  nav: NavItem[]
  colors: BrandColors
  templateImages?: Record<string, string>
  stats?: Stat[]
  services?: Service[]
  testimonials?: Testimonial[]
  gallery?: GalleryItem[]
  team?: Team[]
  faqs?: Faq[]
  beforeAfters?: BeforeAfterRow[]
  processSteps?: ProcessStep[]
  features?: Feature[]
}) {
  const [modalOpen, setModalOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const data = siteData(business, stats, services, testimonials, gallery, team, faqs, beforeAfters, processSteps, features)

  return (
    <div>
      <Section title="Hero">
        <p className="mb-3 text-sm text-text/70">
          {templateImages?.hero
            ? 'Image from the template images.hero fallback.'
            : 'No hero_image_url and no template image — falls back to a brand gradient.'}
        </p>

        <p className="mb-2 font-mono text-xs tracking-wide text-text/50 uppercase">
          variant=full-image-overlay
        </p>
        <div className="overflow-hidden rounded-lg border border-text/15">
          <Hero
            data={data}
            colors={colors}
            variant="full-image-overlay"
            images={templateImages}
          />
        </div>

        <p className="mt-6 mb-2 font-mono text-xs tracking-wide text-text/50 uppercase">
          variant=split-image-text
        </p>
        <div className="overflow-hidden rounded-lg border border-text/15">
          <Hero data={data} colors={colors} variant="split-image-text" images={templateImages} />
        </div>

        <p className="mt-6 mb-2 font-mono text-xs tracking-wide text-text/50 uppercase">
          unknown variant — falls back to the default look
        </p>
        <div className="overflow-hidden rounded-lg border border-text/15">
          <Hero data={data} colors={colors} variant="typo-in-the-config" images={templateImages} />
        </div>
      </Section>

      <Section title="BeforeAfter">
        <p className="mb-3 text-sm text-text/70">
          {beforeAfters.length > 0
            ? 'Drag the handle, or Tab to it and use arrow keys / Home / End. The control is a screen-reader-only range input; the visible divider mirrors it. Second pair has no caption.'
            : 'Zero pairs — renders nothing.'}
        </p>
        <div className="overflow-hidden rounded-lg border border-text/15">
          <BeforeAfter data={data} colors={colors} variant="slider" />
        </div>
      </Section>

      <Section title="PricingTable">
        <p className="mb-3 text-sm text-text/70">
          {services.some((service) => service.price?.trim())
            ? 'Renders services that carry a price — no separate table, so prices cannot drift between two places. featured marks the highlighted tier.'
            : 'No priced services — falls back to a "get in touch for a quote" line.'}
        </p>
        <div className="overflow-hidden rounded-lg border border-text/15">
          <PricingTable data={data} colors={colors} variant="tiers" />
        </div>
      </Section>

      <Section title="ProcessSteps">
        <p className="mb-3 text-sm text-text/70">
          {processSteps.length > 0
            ? 'One <ol>, re-laid-out by flex direction — horizontal from md up, vertical below. The third step has no description.'
            : 'Zero steps — renders nothing.'}
        </p>
        <div className="overflow-hidden rounded-lg border border-text/15">
          <ProcessSteps data={data} colors={colors} variant="numbered" />
        </div>
      </Section>

      <Section title="FeaturesList">
        <p className="mb-3 text-sm text-text/70">
          {features.length > 0
            ? 'Icons come from a curated allowlist, not a lookup into lucide’s ~6000 exports. The last row uses an unknown name and falls back to a check mark.'
            : 'Zero features — renders nothing.'}
        </p>

        <p className="mb-2 font-mono text-xs tracking-wide text-text/50 uppercase">
          variant=inline (default)
        </p>
        <div className="overflow-hidden rounded-lg border border-text/15">
          <FeaturesList data={data} colors={colors} variant="inline" />
        </div>

        <p className="mt-6 mb-2 font-mono text-xs tracking-wide text-text/50 uppercase">
          variant=cards
        </p>
        <div className="overflow-hidden rounded-lg border border-text/15">
          <FeaturesList data={data} colors={colors} variant="cards" label="What you get" />
        </div>
      </Section>

      <Section title="TeamGrid">
        <p className="mb-3 text-sm text-text/70">
          {team.length > 0
            ? 'One member has no photo (initial fallback) and one has no contact links.'
            : 'Zero team members — renders nothing.'}
        </p>
        <div className="overflow-hidden rounded-lg border border-text/15">
          <TeamGrid data={data} colors={colors} variant="default" label="Meet the team" />
        </div>
      </Section>

      <Section title="CTASection">
        {(['reservation', 'booking'] as const).map((ctaVariant) => (
          <div key={ctaVariant} className="mb-6">
            <p className="mb-2 font-mono text-xs tracking-wide text-text/50 uppercase">
              variant={ctaVariant}
            </p>
            <div className="overflow-hidden rounded-lg border border-text/15">
              <CTASection data={data} colors={colors} variant={ctaVariant} />
            </div>
          </div>
        ))}
        <p className="text-xs text-text/50">
          Band is bg-primary with white text — the pairing auditPalette() checks, so a palette
          that passes the contrast warning is readable here by construction.
        </p>
      </Section>

      <Section title="MapSection">
        <p className="mb-3 text-sm text-text/70">
          {business.google_maps_embed
            ? 'The pasted embed is parsed for its src, host-checked, and a fresh iframe is built from it. The client’s markup never reaches the DOM.'
            : 'No embed pasted — falls back to the address plus an external Google Maps link.'}
        </p>
        <div className="overflow-hidden rounded-lg border border-text/15">
          <MapSection data={data} colors={colors} variant="embedded" />
        </div>

        <p className="mt-6 mb-2 font-mono text-xs tracking-wide text-text/50 uppercase">
          extractMapEmbedUrl — what survives validation
        </p>
        <ul className="space-y-1.5 rounded-lg border border-text/15 p-4 font-mono text-xs">
          {mapSanitiserCases.map(([input, note]) => {
            const result = extractMapEmbedUrl(input)
            return (
              <li key={input} className="flex flex-wrap items-baseline gap-2">
                <Badge variant={result ? 'success' : 'error'}>
                  {result ? 'accepted' : 'rejected'}
                </Badge>
                <span className="text-text/50">{note}</span>
                <span className="w-full break-all text-text/70">{input.slice(0, 96)}</span>
              </li>
            )
          })}
        </ul>
      </Section>

      <Section title="FAQSection">
        <p className="mb-3 text-sm text-text/70">
          {faqs.length > 0
            ? 'Reuses ui/Accordion for the disclosure behaviour. Emits FAQPage JSON-LD; the first answer has two paragraphs.'
            : 'Zero FAQs — renders nothing, and importantly emits no empty FAQPage structured data.'}
        </p>
        <div className="overflow-hidden rounded-lg border border-text/15">
          <FAQSection data={data} colors={colors} variant="default" />
        </div>
      </Section>

      <Section title="Gallery">
        <p className="mb-3 text-sm text-text/70">
          {gallery.length > 0
            ? 'Click any tile to open the lightbox: arrow keys move, Escape closes, focus returns to the tile you opened. All thumbnails are lazy-loaded.'
            : 'Zero images — renders a short line rather than a blank section, since this also backs the /gallery page.'}
        </p>

        <p className="mb-2 font-mono text-xs tracking-wide text-text/50 uppercase">
          variant=masonry
        </p>
        <div className="overflow-hidden rounded-lg border border-text/15">
          <Gallery data={data} colors={colors} variant="masonry" />
        </div>

        <p className="mt-6 mb-2 font-mono text-xs tracking-wide text-text/50 uppercase">
          variant=grid
        </p>
        <div className="overflow-hidden rounded-lg border border-text/15">
          <Gallery data={data} colors={colors} variant="grid" label="Our space" />
        </div>
      </Section>

      <Section title="TestimonialsSlider">
        <p className="mb-3 text-sm text-text/70">
          {testimonials.length > 0
            ? 'Auto-advances every 6s; pauses on hover and on keyboard focus. Arrow keys move it, touch swipes it, and the pause button is there because hover is not a mechanism a keyboard or touch user can use (WCAG 2.2.2). Under reduce-motion it does not advance and the pause button is hidden.'
            : 'Zero testimonials — renders nothing, same as About and Stats.'}
        </p>

        <p className="mb-2 font-mono text-xs tracking-wide text-text/50 uppercase">
          variant=slider
        </p>
        <div className="overflow-hidden rounded-lg border border-text/15">
          <TestimonialsSlider data={data} colors={colors} variant="slider" />
        </div>

        <p className="mt-6 mb-2 font-mono text-xs tracking-wide text-text/50 uppercase">
          variant=cards
        </p>
        <div className="overflow-hidden rounded-lg border border-text/15">
          <TestimonialsSlider data={data} colors={colors} variant="cards" label="In their words" />
        </div>

        {testimonials.length > 0 ? (
          <>
            <p className="mt-6 mb-2 font-mono text-xs tracking-wide text-text/50 uppercase">
              slider with a single testimonial — no controls, no timer
            </p>
            <div className="overflow-hidden rounded-lg border border-text/15">
              <TestimonialsSlider
                data={siteData(business, stats, services, testimonials.slice(0, 1))}
                colors={colors}
                variant="slider"
              />
            </div>
          </>
        ) : null}
      </Section>

      <Section title="ServicesGrid">
        <p className="mb-3 text-sm text-text/70">
          {services.length > 0
            ? 'Same data, three variants. Cards link to /services/[slug].'
            : 'Zero services — renders a short line rather than a blank section, since this component also backs the /services page.'}
        </p>

        {(['menu-grid', 'cards', 'pricing-cards'] as const).map((servicesVariant) => (
          <div key={servicesVariant} className="mb-6">
            <p className="mb-2 font-mono text-xs tracking-wide text-text/50 uppercase">
              variant={servicesVariant}
            </p>
            <div className="overflow-hidden rounded-lg border border-text/15">
              <ServicesGrid
                data={data}
                colors={colors}
                variant={servicesVariant}
                label={servicesVariant === 'menu-grid' ? 'Our Menu' : 'Services'}
              />
            </div>
          </div>
        ))}
      </Section>

      <Section title="ServiceDetail">
        <p className="mb-3 text-sm text-text/70">
          {services.length > 0
            ? 'Renders data.services[0] — the /services/[slug] page narrows the array to the service it resolved from the slug.'
            : 'Empty services array — falls back to a "not found" state instead of crashing.'}
        </p>
        <div className="overflow-hidden rounded-lg border border-text/15">
          <ServiceDetail
            // Narrowed the same way the real page does it.
            data={siteData(business, stats, services.slice(1, 2))}
            colors={colors}
            variant="default"
          />
        </div>
      </Section>

      <Section title="AboutSection">
        <p className="mb-3 text-sm text-text/70">
          {business.description
            ? 'variant=split-image-text. Blank lines in the description become separate paragraphs.'
            : 'No business.description — the section renders nothing at all rather than an empty band.'}
        </p>
        <div className="overflow-hidden rounded-lg border border-text/15">
          <AboutSection
            data={data}
            colors={colors}
            variant="split-image-text"
            images={templateImages}
          />
          {!business.description ? (
            <p className="p-4 text-sm text-text/50 italic">
              (nothing rendered above — this is the empty state)
            </p>
          ) : null}
        </div>
      </Section>

      <Section title="StatsSection">
        <p className="mb-3 text-sm text-text/70">
          {stats.length > 0
            ? 'Counts up once when scrolled into view. Scroll it out and back — it does not replay. Turn on OS "reduce motion" and it shows the final figures immediately.'
            : 'Zero stats rows — renders nothing rather than an empty band.'}
        </p>
        <div className="overflow-hidden rounded-lg border border-text/15">
          <StatsSection data={data} colors={colors} variant="default" label="By the numbers" />
          {stats.length === 0 ? (
            <p className="p-4 text-sm text-text/50 italic">
              (nothing rendered above — this is the empty state)
            </p>
          ) : null}
        </div>
      </Section>

      <Section title="Header">
        <p className="mb-3 text-sm text-text/70">
          {business.logo_url ? 'With logo image.' : 'No logo_url — falls back to the business name.'}{' '}
          Sticky is demonstrated inside these scroll boxes; on a real page it sticks to the
          viewport.
        </p>

        <p className="mb-2 font-mono text-xs tracking-wide text-text/50 uppercase">
          variant=solid
        </p>
        {/* overflow-y-auto makes this box the scroll container, so `sticky`
         *  demonstrates here instead of pinning to the viewport behind. */}
        <div className="h-56 overflow-y-auto rounded-lg border border-text/15">
          <Header business={business} items={nav} />
          <div className="space-y-3 p-4 text-sm text-text/60">
            {Array.from({ length: 8 }, (_, i) => (
              <p key={i}>Scroll me — the header stays pinned to the top of this box.</p>
            ))}
          </div>
        </div>

        <p className="mt-6 mb-2 font-mono text-xs tracking-wide text-text/50 uppercase">
          variant=transparent (top state, over a hero)
        </p>
        <div className="h-56 overflow-y-auto rounded-lg border border-text/15">
          <Header business={business} items={nav} variant="transparent" />
          <div className="-mt-16 flex h-56 items-end bg-gradient-to-br from-secondary to-primary p-4 sm:-mt-20">
            <p className="text-sm text-white/90">Mock hero image area.</p>
          </div>
          <div className="space-y-3 p-4 text-sm text-text/60">
            {Array.from({ length: 6 }, (_, i) => (
              <p key={i}>Content below the hero.</p>
            ))}
          </div>
        </div>
        <p className="mt-2 text-xs text-text/50">
          The transparent→solid switch listens to <em>window</em> scroll, which is correct for a
          real page but means it will not toggle inside these boxes.
        </p>
      </Section>

      <Section title="MobileMenu">
        <p className="mb-3 text-sm text-text/70">
          Hidden above the <code className="font-mono">md</code> breakpoint, so it is rendered
          directly here to stay testable at any width. Opens a drawer; closes on Escape, on
          backdrop click, and on navigation.
        </p>
        {/* md:block overrides the component's own md:hidden through twMerge —
         *  no !important needed (and Tailwind v4 moved that to a suffix anyway). */}
        <MobileMenu items={nav} businessName={business.name} className="md:block" />
      </Section>

      <Section title="Swatches">
        <div className="flex flex-wrap gap-3">
          {['bg-primary', 'bg-secondary', 'bg-accent'].map((token) => (
            <div key={token} className="text-center">
              <div className={`size-14 rounded-lg ${token}`} />
              <p className="mt-1 font-mono text-[11px] text-text/60">{token}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Button">
        {buttonSizes.map((size) => (
          <Row key={size} label={`size=${size}`}>
            {buttonVariants.map((variant) => (
              <Button key={variant} variant={variant} size={size}>
                {variant}
              </Button>
            ))}
          </Row>
        ))}

        <Row label="loading">
          {buttonVariants.map((variant) => (
            <Button key={variant} variant={variant} loading>
              Saving
            </Button>
          ))}
        </Row>

        <Row label="disabled">
          {buttonVariants.map((variant) => (
            <Button key={variant} variant={variant} disabled>
              Disabled
            </Button>
          ))}
        </Row>

        <Row label="href — renders next/link">
          <Button href="/test-ui">Internal link</Button>
          <Button href="/test-ui" variant="outline">
            Outline link
          </Button>
          <Button href="/test-ui" disabled>
            Disabled link
          </Button>
        </Row>

        <Row label="fullWidth">
          <Button fullWidth>Full width</Button>
        </Row>
      </Section>

      <Section title="Badge">
        <Row label="size=sm">
          {badgeVariants.map((variant) => (
            <Badge key={variant} variant={variant}>
              {variant}
            </Badge>
          ))}
        </Row>
        <Row label="size=md">
          {badgeVariants.map((variant) => (
            <Badge key={variant} variant={variant} size="md">
              {variant}
            </Badge>
          ))}
        </Row>
      </Section>

      <Section title="Card">
        <div className="grid gap-4 sm:grid-cols-3">
          {cardVariants.map((variant) => (
            <Card key={variant} variant={variant}>
              <h4 className="font-semibold text-text">{variant}</h4>
              <p className="mt-1 text-sm text-text/70">Body copy.</p>
            </Card>
          ))}
        </div>
        <div className="mt-4">
          <Card interactive>
            <h4 className="font-semibold text-text">interactive</h4>
            <p className="mt-1 text-sm text-text/70">Lifts on hover.</p>
          </Card>
        </div>
      </Section>

      <Section title="Form fields">
        <div className="grid gap-5">
          <Input label="Full name" placeholder="Jane Doe" required />
          <Input
            label="Email"
            type="email"
            placeholder="jane@example.com"
            helpText="We only use this to reply."
          />
          <Input label="Phone" defaultValue="not-a-phone-number" error="Enter a valid phone number." />
          <Input label="Disabled" placeholder="Unavailable" disabled />

          <Select
            label="Service"
            placeholder="Choose a service…"
            required
            options={[
              { value: 'cut', label: 'Haircut' },
              { value: 'colour', label: 'Colour' },
              { value: 'booked', label: 'Fully booked', disabled: true },
            ]}
          />
          <Select
            label="Time"
            error="This slot is no longer available."
            options={[
              { value: '9', label: '09:00' },
              { value: '10', label: '10:00' },
            ]}
          />

          <Textarea label="Message" placeholder="How can we help?" helpText="Max 1000 characters." />
          <Textarea label="Notes" defaultValue="Too short" error="Tell us a little more." />
        </div>
      </Section>

      <Section title="ContactForm / BookingForm">
        <p className="mb-3 text-sm text-text/70">
          Fields are driven by the active template config. Here{' '}
          <code className="font-mono">NEXT_PUBLIC_TEMPLATE_ID</code> is unset, so both fall back to
          their default field sets. Submit empty for inline validation; the honeypot is off-screen;
          BookingForm blocks past dates and uses a time select. A real submit posts to the{' '}
          <code className="font-mono">submitForm</code> Server Action.
        </p>

        <p className="mb-2 font-mono text-xs tracking-wide text-text/50 uppercase">ContactForm</p>
        <div className="overflow-hidden rounded-lg border border-text/15">
          <ContactForm data={data} colors={colors} variant="default" label="Contact us" />
        </div>

        <p className="mt-6 mb-2 font-mono text-xs tracking-wide text-text/50 uppercase">
          BookingForm
        </p>
        <div className="overflow-hidden rounded-lg border border-text/15">
          <BookingForm data={data} colors={colors} variant="default" label="Reserve a table" />
        </div>
      </Section>

      <Section title="Loader">
        <Row label="sizes">
          <Loader size="sm" />
          <Loader size="md" />
          <Loader size="lg" />
        </Row>
        <Row label="inherits currentColor">
          <span className="text-primary">
            <Loader size="md" />
          </span>
          <span className="text-accent">
            <Loader size="md" />
          </span>
        </Row>
      </Section>

      <Section title="Modal">
        <Row label="Escape, backdrop click, focus trap, focus restore">
          <Button onClick={() => setModalOpen(true)}>Open modal</Button>
          <Button variant="outline" onClick={() => setConfirmOpen(true)}>
            Confirmation
          </Button>
        </Row>

        <Modal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          title="Book an appointment"
          description="Tab through — focus should stay inside this dialog."
          footer={
            <>
              <Button variant="ghost" onClick={() => setModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setModalOpen(false)}>Confirm</Button>
            </>
          }
        >
          <div className="grid gap-4">
            <Input label="Name" placeholder="Jane Doe" />
            <Input label="Email" type="email" placeholder="jane@example.com" />
            <Textarea label="Anything we should know?" rows={3} />
          </div>
        </Modal>

        <Modal
          open={confirmOpen}
          onClose={() => setConfirmOpen(false)}
          title="Delete this service?"
          description="This cannot be undone."
          size="sm"
          closeOnBackdropClick={false}
          footer={
            <>
              <Button variant="ghost" onClick={() => setConfirmOpen(false)}>
                Cancel
              </Button>
              <Button variant="secondary" onClick={() => setConfirmOpen(false)}>
                Delete
              </Button>
            </>
          }
        >
          <p className="text-text/80">Backdrop click will not dismiss this one. Escape still will.</p>
        </Modal>
      </Section>

      <Section title="Accordion">
        <p className="mb-2 font-mono text-xs tracking-wide text-text/50 uppercase">
          single open (default)
        </p>
        <Accordion
          defaultOpen={[0]}
          items={[
            { title: 'Do you take walk-ins?', content: <p>Yes, subject to availability.</p> },
            { title: 'Where do I park?', content: <p>Free parking behind the building.</p> },
            { title: 'How do I cancel?', content: <p>Call us at least 24 hours ahead.</p> },
          ]}
        />

        <p className="mt-6 mb-2 font-mono text-xs tracking-wide text-text/50 uppercase">
          allowMultiple
        </p>
        <Accordion
          allowMultiple
          items={[
            { title: 'First', content: <p>Both of these can be open at once.</p> },
            { title: 'Second', content: <p>Try it.</p> },
          ]}
        />

        <p className="mt-6 mb-2 font-mono text-xs tracking-wide text-text/50 uppercase">
          empty items — renders nothing
        </p>
        <Accordion items={[]} />
      </Section>

      <Section title="Footer">
        <p className="mb-3 text-sm text-text/70">
          {business.working_hours
            ? 'Hours from the working_hours JSONB, socials from the URL columns.'
            : 'No hours, no socials, no address — every block is conditional, so the footer collapses to name, nav and legal links.'}
        </p>
        <div className="overflow-hidden rounded-lg border border-text/15">
          <Footer business={business} items={nav} />
        </div>
      </Section>
    </div>
  )
}

/** One themed column: a scoped --brand-* wrapper around the shared showcase. */
function ThemeColumn({
  name,
  source,
  colors,
  business,
  nav,
  templateImages,
  stats,
  services,
  testimonials,
  gallery,
  team,
  faqs,
  beforeAfters,
  processSteps,
  features,
}: {
  name: string
  source: string
  colors: BrandColors
  business: Business
  nav: NavItem[]
  templateImages?: Record<string, string>
  stats?: Stat[]
  services?: Service[]
  testimonials?: Testimonial[]
  gallery?: GalleryItem[]
  team?: Team[]
  faqs?: Faq[]
  beforeAfters?: BeforeAfterRow[]
  processSteps?: ProcessStep[]
  features?: Feature[]
}) {
  return (
    <div
      style={brandStyle(colors)}
      className="rounded-xl border border-black/10 bg-background p-5 text-text"
    >
      <header className="mb-4">
        <h2 className="text-xl font-bold text-text">{name}</h2>
        <p className="text-sm text-text/60">{source}</p>
        <dl className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-text/60">
          {Object.entries(colors).map(([key, value]) => (
            <div key={key} className="flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="inline-block size-3 rounded-sm border border-black/20"
                style={{ background: value }}
              />
              <dt className="sr-only">{key}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <ContrastReport colors={colors} />
      <ComponentShowcase
        business={business}
        nav={nav}
        colors={colors}
        templateImages={templateImages}
        stats={stats}
        services={services}
        testimonials={testimonials}
        gallery={gallery}
        team={team}
        faqs={faqs}
        beforeAfters={beforeAfters}
        processSteps={processSteps}
        features={features}
      />
    </div>
  )
}

export default function TestUiGallery() {
  return (
    <main className="mx-auto max-w-[1600px] px-4 py-12">
      <h1 className="text-3xl font-bold text-text">Brand colour system</h1>
      <p className="mt-2 max-w-3xl text-text/70">
        Both columns render the identical component tree with identical props. The only
        difference is the <code className="font-mono">--brand-*</code> custom properties on
        each column&rsquo;s wrapper — the same variables{' '}
        <code className="font-mono">layout.tsx</code> injects on{' '}
        <code className="font-mono">&lt;body&gt;</code> per deployment. No component knows a
        theme exists.
      </p>

      <div className="mt-8">
        <DashboardComponentsPreview />
      </div>

      <div className="mt-4 max-w-3xl rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
        <strong>Known exception:</strong> <code className="font-mono">Modal</code> renders
        through a portal into <code className="font-mono">document.body</code>, so it escapes
        these scoped wrappers and picks up the page-level palette instead of its column&rsquo;s.
        That is correct in production — a real deployment has one palette, set on{' '}
        <code className="font-mono">&lt;body&gt;</code> — so Modal is not being complicated to
        satisfy this page.
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <ThemeColumn
          name="Restaurant"
          source="Template colours · fully populated business row"
          colors={restaurantColors}
          business={fullBusiness}
          nav={restaurantTemplate.navigation}
          templateImages={restaurantTemplate.images}
          stats={demoStats}
          services={demoServices}
          testimonials={demoTestimonials}
          gallery={demoGallery}
          team={demoTeam}
          faqs={demoFaqs}
          beforeAfters={demoBeforeAfters}
          processSteps={demoProcessSteps}
          features={demoFeatures}
        />
        <ThemeColumn
          name="Salon"
          source="Database colour overrides · near-empty business row"
          colors={salonColors}
          business={sparseBusiness}
          nav={salonNav}
        />
      </div>
    </main>
  )
}
