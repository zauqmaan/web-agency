# Business Website Template Agency — Roadmap (v2, corrected)

> This is the architecture blueprint for the project. Claude Code should read this file whenever it needs to understand structure, schema, or conventions. Day-to-day build instructions live in `claude-code-prompt-playbook.md`.

---

## 0. WHAT CHANGED FROM v1 (read this first)

Five corrections were made to the original plan. They matter:

1. **Multi-tenant decision made explicit.** v1 was contradictory: it had `business_id` foreign keys everywhere (multi-tenant) but fetched with `.single()` (single-tenant), and told you to create a new Supabase project per client. Decision below: **one deployment + one Supabase project per client** (isolated), with `business_id` kept in the schema for safety and future flexibility. `slug UNIQUE` is fixed to `UNIQUE(business_id, slug)`.
2. **Cost table corrected.** Vercel's free Hobby tier does not permit commercial use — client sites need a paid plan. Supabase free projects pause after inactivity, which is fatal for a live client site. Real numbers below.
3. **Spam protection added.** Public forms without protection get flooded within weeks and will burn your Resend quota. Honeypot + rate limit + optional Turnstile is now part of the build.
4. **Legal/compliance pages added.** Privacy policy, terms, cookie notice — required in most markets and expected by real business clients.
5. **Scope realism.** 10 templates in 8 weeks while learning Next.js and Supabase is aggressive. Ship 5 templates properly, then add the rest. A "Minimum Shippable Product" milestone is defined at Week 5.

---

## 1. STACK

| Layer | Choice | Notes |
|---|---|---|
| Framework | Next.js 16 (App Router) | Server Components, Server Actions, Metadata API, ISR. Async `params`/`cookies`/`headers`; Turbopack by default — see CLAUDE.md §7 |
| Language | TypeScript | Basic types only — interfaces + props. No advanced generics needed |
| Styling | TailwindCSS v4 | CSS-first config — no `tailwind.config.ts`. CSS-variable-driven brand colors (see §4) |
| Database | Supabase (Postgres) | Also Auth + Storage |
| Email | Resend | Form notifications; requires verified sending domain |
| Forms | React Hook Form + Zod | Validation both client and server side |
| Animation | Framer Motion | Subtle only — business sites, not portfolios |
| Icons | Lucide React | |
| Hosting | Vercel | Paid plan for commercial client sites |
| Errors | Sentry (free tier) | Added — you cannot debug client sites you can't see |
| Analytics | Vercel Analytics or Plausible | Clients will ask for traffic numbers |
| Editor | Claude Code | With CLAUDE.md + playbook |

**Why Next.js:** best-in-class SSR/SSG for SEO, API routes and Server Actions mean no separate backend, huge community (so AI assistance is strongest here), first-class Vercel deploys, and React knowledge transfers directly.

---

## 2. ARCHITECTURE DECISION: HOW CLIENTS ARE ISOLATED

### The rule

**One codebase (one Git repo) → deployed once per client, each with its own Supabase project.**

```
business-templates (ONE repo, your master)
        │
        ├── deploy → bella-cucina.com     + Supabase project A
        ├── deploy → glow-salon.com       + Supabase project B
        └── deploy → apex-law.com         + Supabase project C
```

Every client site runs the **same code**, just different env vars, different database, and a different `NEXT_PUBLIC_TEMPLATE_ID`. Improvements to the shared repo get pulled into client deployments when you choose (`git pull upstream main`).

### Why this and not one shared database

- **Data isolation:** a bug or bad RLS policy can't leak one client's form submissions to another. This is the reason a real agency does it this way.
- **Client exit is clean:** hand over one repo + one database.
- **Simpler code:** no tenant resolution by domain, no cross-tenant auth complexity.

Trade-off: more projects to manage. Acceptable at 10–30 clients. If you ever exceed that, revisit shared-database multi-tenancy.

### Keep `business_id` anyway

Every table keeps `business_id`. Costs nothing, and means a future move to shared multi-tenancy doesn't require a schema rewrite. The app reads the active business via a single `business` row.

---

## 3. PROJECT STRUCTURE

```
business-templates/
├── CLAUDE.md                             # Project memory for Claude Code
├── ROADMAP.md                            # This file
├── claude-code-prompt-playbook.md        # Build prompts
├── docs/
│   ├── NEW-CLIENT-SETUP.md               # Your launch checklist
│   └── CLIENT-GUIDE.md                   # Non-technical dashboard guide
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx                      # Renders active template home
│   │   ├── (site)/
│   │   │   ├── about/page.tsx
│   │   │   ├── services/page.tsx
│   │   │   ├── services/[slug]/page.tsx
│   │   │   ├── gallery/page.tsx
│   │   │   ├── contact/page.tsx
│   │   │   ├── booking/page.tsx
│   │   │   ├── privacy/page.tsx          # ADDED
│   │   │   ├── terms/page.tsx            # ADDED
│   │   │   └── not-found.tsx             # ADDED
│   │   ├── dashboard/
│   │   │   ├── layout.tsx
│   │   │   ├── login/page.tsx
│   │   │   ├── page.tsx
│   │   │   ├── business/page.tsx
│   │   │   ├── services/page.tsx
│   │   │   ├── testimonials/page.tsx
│   │   │   ├── team/page.tsx
│   │   │   ├── gallery/page.tsx
│   │   │   ├── faqs/page.tsx
│   │   │   ├── forms/page.tsx
│   │   │   ├── seo/page.tsx
│   │   │   └── settings/page.tsx
│   │   ├── preview/[template]/page.tsx    # ADDED — demo all templates locally
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   ├── error.tsx                      # ADDED
│   │   └── loading.tsx                    # ADDED
│   │
│   ├── components/
│   │   ├── ui/            Button, Input, Textarea, Select, Card, Badge, Modal, Loader
│   │   ├── sections/      Hero, AboutSection, ServicesGrid, ServiceDetail,
│   │   │                  TestimonialsSlider, TeamGrid, Gallery, CTASection,
│   │   │                  ContactForm, BookingForm, MapSection, StatsSection,
│   │   │                  FAQSection, FeaturesList, PricingTable, ProcessSteps,
│   │   │                  BeforeAfter
│   │   ├── layout/        Header, Footer, MobileMenu, DashboardSidebar
│   │   └── dashboard/     ImageUpload, DataTable, CrudList, ColorPicker,
│   │                      FormSubmissions, SortableList
│   │
│   ├── templates/         restaurant.ts, salon.ts, clinic.ts, law-firm.ts,
│   │                      construction.ts, cleaning.ts, gym.ts, real-estate.ts,
│   │                      car-workshop.ts, travel.ts
│   │
│   ├── lib/
│   │   ├── supabase/      client.ts, server.ts, admin.ts, types.ts
│   │   ├── resend.ts
│   │   ├── rate-limit.ts                 # ADDED
│   │   ├── validation.ts                 # ADDED — shared Zod schemas
│   │   ├── seo.ts
│   │   └── utils.ts                      # cn() helper
│   │
│   └── types/             business.ts, service.ts, testimonial.ts, template.ts
│
├── supabase/
│   ├── schema.sql
│   ├── policies.sql
│   ├── triggers.sql                      # ADDED — updated_at automation
│   └── seed/                             # one seed file per template demo
│
├── public/images/placeholders/
├── .env.example                          # ADDED — names only, no secrets
└── .env.local                            # gitignored
```

**Tailwind v4 note:** there is no `tailwind.config.ts`. Theme tokens are declared in
CSS via `@theme` in `src/app/globals.css` — see §4.

**Note the change:** the site lives at the root (`/about`, `/services`) rather than under `/[template]/`. Each deployment is one business, so a template segment in the URL would hurt SEO and look unprofessional. `/preview/[template]` exists only for your own demos and is `noindex`.

---

## 4. BRAND COLOR SYSTEM (the linchpin)

Template config supplies defaults → database values override them → both are injected as CSS variables on the root layout → Tailwind reads the variables.

```ts
// Resolution order
const colors = {
  primary:   business.primary_color   ?? template.colors.primary,
  secondary: business.secondary_color ?? template.colors.secondary,
  accent:    business.accent_color    ?? template.colors.accent,
  // ...
}
```

```tsx
// src/app/layout.tsx — resolved values injected per deployment
<body style={{
  '--brand-primary': colors.primary,
  '--brand-secondary': colors.secondary,
  '--brand-accent': colors.accent,
} as React.CSSProperties}>
```

```css
/* src/app/globals.css — Tailwind v4 is configured in CSS, not JS */
@import "tailwindcss";

@theme inline {
  --color-primary:   var(--brand-primary);
  --color-secondary: var(--brand-secondary);
  --color-accent:    var(--brand-accent);
}
```

Two namespaces on purpose: `--color-*` is Tailwind's token namespace, `--brand-*`
holds the injected runtime values. Keeping them distinct avoids a self-referential
variable.

Then every component just uses `bg-primary`, `text-accent` etc. and re-themes instantly. **Requirement: always ensure text/background contrast meets WCAG AA** — the dashboard color picker should warn on poor contrast, or clients will make their own site unreadable.

---

## 5. TEMPLATE CONFIG SYSTEM

Each template is a typed config object. Nothing more.

```ts
// src/types/template.ts
export type SectionType =
  | 'hero' | 'about' | 'services' | 'testimonials' | 'gallery' | 'team'
  | 'cta' | 'map' | 'faq' | 'stats' | 'pricing' | 'process' | 'before-after'
  | 'features' | 'contact'

export interface TemplateConfig {
  id: string
  name: string
  description: string
  colors: { primary: string; secondary: string; accent: string; background: string; text: string }
  fonts?: { heading: string; body: string }        // ADDED — fonts differentiate templates more than colors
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
  labels?: Record<string, string>                   // ADDED — e.g. services → "Menu" / "Practice Areas"
}
```

```ts
// src/templates/restaurant.ts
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
    booking: { enabled: true, label: 'Reserve a Table',
               fields: ['name', 'email', 'phone', 'date', 'time', 'guests', 'notes'] },
  },
  seo: {
    title: 'Restaurant Name | Fine Dining',
    description: 'Experience exquisite cuisine...',
    keywords: ['restaurant', 'fine dining', 'food'],
  },
  images: { hero: '/images/placeholders/restaurant-hero.jpg' },
  labels: { services: 'Menu', team: 'Our Chefs' },
}
```

### Dynamic renderer

```tsx
const sectionComponents: Record<SectionType, React.ComponentType<SectionProps>> = {
  hero: Hero, about: AboutSection, services: ServicesGrid, /* ... */
}

export default async function HomePage() {
  const template = getActiveTemplate()          // from NEXT_PUBLIC_TEMPLATE_ID
  const data = await getBusinessData()
  const colors = resolveColors(template, data.business)

  return (
    <main>
      {template.homeSections.map((s, i) => {
        const Component = sectionComponents[s.type]
        if (!Component) return null              // never crash on a bad config
        return <Component key={i} variant={s.variant} label={s.label}
                          data={data} colors={colors} />
      })}
    </main>
  )
}
```

**Every section component signature:** `{ data, colors, variant, label }`. No exceptions — this consistency is what makes templates cheap.

---

## 6. DATABASE SCHEMA (corrected)

```sql
-- ============ BUSINESS ============
CREATE TABLE business (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  tagline TEXT,
  description TEXT,
  phone TEXT,
  whatsapp TEXT,                                   -- ADDED: essential in many markets
  email TEXT,
  address TEXT, city TEXT, state TEXT, zip TEXT, country TEXT,
  timezone TEXT DEFAULT 'UTC',                     -- ADDED: bookings need this
  logo_url TEXT,
  favicon_url TEXT,
  primary_color TEXT, secondary_color TEXT, accent_color TEXT,
  background_color TEXT, text_color TEXT,
  facebook_url TEXT, instagram_url TEXT, twitter_url TEXT,
  linkedin_url TEXT, youtube_url TEXT, tiktok_url TEXT,
  google_maps_embed TEXT,
  latitude NUMERIC, longitude NUMERIC,             -- ADDED: for LocalBusiness schema
  working_hours JSONB DEFAULT '[]',
  notification_email TEXT,                         -- ADDED: where form emails go
  template_id TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
-- working_hours shape:
-- [{"day":"monday","open":"09:00","close":"22:00","closed":false}, ...]

-- ============ PROFILES (ADDED — links auth users to the business) ============
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  business_id UUID REFERENCES business(id) ON DELETE CASCADE,
  full_name TEXT,
  role TEXT DEFAULT 'admin' CHECK (role IN ('admin','editor')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============ SERVICES ============
CREATE TABLE services (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID REFERENCES business(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  slug TEXT NOT NULL,
  description TEXT,
  long_description TEXT,                           -- ADDED: for the detail page
  price TEXT,
  price_numeric NUMERIC,
  duration TEXT,
  image_url TEXT,
  category TEXT,                                   -- ADDED: menu sections, practice areas
  featured BOOLEAN DEFAULT FALSE,
  is_published BOOLEAN DEFAULT TRUE,               -- ADDED
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (business_id, slug)                       -- FIXED (was globally UNIQUE)
);

-- ============ TESTIMONIALS ============
CREATE TABLE testimonials (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID REFERENCES business(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  rating INTEGER DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  text TEXT NOT NULL,
  image_url TEXT,
  service TEXT,
  featured BOOLEAN DEFAULT FALSE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============ TEAM ============
CREATE TABLE team (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID REFERENCES business(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  role TEXT, bio TEXT, image_url TEXT,
  email TEXT, linkedin_url TEXT,                   -- ADDED
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============ GALLERY ============
CREATE TABLE gallery (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID REFERENCES business(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  alt_text TEXT,                                   -- required for SEO + accessibility
  category TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============ FORM SUBMISSIONS ============
CREATE TABLE form_submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID REFERENCES business(id) ON DELETE CASCADE,
  form_type TEXT NOT NULL CHECK (form_type IN ('contact','booking')),
  data JSONB NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  is_spam BOOLEAN DEFAULT FALSE,                   -- ADDED
  email_sent BOOLEAN DEFAULT FALSE,                -- ADDED: know if notification failed
  ip_hash TEXT,                                    -- ADDED: rate limiting, hashed not raw
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============ SEO ============
CREATE TABLE seo_settings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID REFERENCES business(id) ON DELETE CASCADE UNIQUE,
  home_title TEXT, home_description TEXT, home_keywords TEXT[],
  about_title TEXT, about_description TEXT,
  services_title TEXT, services_description TEXT,
  contact_title TEXT, contact_description TEXT,
  og_image_url TEXT,
  google_site_verification TEXT,                   -- ADDED
  google_analytics_id TEXT,                        -- ADDED
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============ FAQS / BEFORE-AFTERS / PAGES ============
CREATE TABLE faqs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID REFERENCES business(id) ON DELETE CASCADE,
  question TEXT NOT NULL, answer TEXT NOT NULL,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE before_afters (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID REFERENCES business(id) ON DELETE CASCADE,
  before_image_url TEXT NOT NULL,
  after_image_url TEXT NOT NULL,
  title TEXT, description TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE pages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID REFERENCES business(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  slug TEXT NOT NULL,
  content JSONB DEFAULT '[]',
  is_published BOOLEAN DEFAULT FALSE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (business_id, slug)
);

-- ============ INDEXES ============
CREATE INDEX idx_services_business ON services(business_id, sort_order);
CREATE INDEX idx_testimonials_business ON testimonials(business_id, sort_order);
CREATE INDEX idx_team_business ON team(business_id, sort_order);
CREATE INDEX idx_gallery_business ON gallery(business_id, sort_order);
CREATE INDEX idx_faqs_business ON faqs(business_id, sort_order);
CREATE INDEX idx_before_afters_business ON before_afters(business_id, sort_order);
CREATE INDEX idx_submissions_business ON form_submissions(business_id, created_at DESC);
CREATE INDEX idx_submissions_unread ON form_submissions(business_id, is_read);
```

### updated_at trigger (was missing in v1)

```sql
CREATE OR REPLACE FUNCTION set_updated_at() RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_business_updated   BEFORE UPDATE ON business
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER trg_services_updated   BEFORE UPDATE ON services
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER trg_seo_updated        BEFORE UPDATE ON seo_settings
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER trg_pages_updated      BEFORE UPDATE ON pages
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
```

### RLS — the important corrections

```sql
-- Enable on every table
ALTER TABLE business          ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles          ENABLE ROW LEVEL SECURITY;
ALTER TABLE services          ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials      ENABLE ROW LEVEL SECURITY;
ALTER TABLE team              ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery           ENABLE ROW LEVEL SECURITY;
ALTER TABLE faqs              ENABLE ROW LEVEL SECURITY;
ALTER TABLE before_afters     ENABLE ROW LEVEL SECURITY;
ALTER TABLE seo_settings      ENABLE ROW LEVEL SECURITY;
ALTER TABLE pages             ENABLE ROW LEVEL SECURITY;
ALTER TABLE form_submissions  ENABLE ROW LEVEL SECURITY;

-- Public read for website content (repeat for services, testimonials, team,
-- gallery, faqs, before_afters, seo_settings)
CREATE POLICY "public read business" ON business FOR SELECT USING (true);
CREATE POLICY "public read services" ON services
  FOR SELECT USING (is_published = true);
CREATE POLICY "public read pages" ON pages
  FOR SELECT USING (is_published = true);

-- CRITICAL: form_submissions must NOT be publicly readable.
-- Public may INSERT only. Reading is authenticated-only.
CREATE POLICY "public insert submissions" ON form_submissions
  FOR INSERT WITH CHECK (true);
CREATE POLICY "auth read submissions" ON form_submissions
  FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "auth update submissions" ON form_submissions
  FOR UPDATE USING (auth.role() = 'authenticated');

-- Authenticated write on all content tables — write these out for EVERY table:
CREATE POLICY "auth all services" ON services FOR ALL
  USING (auth.role() = 'authenticated') WITH CHECK (auth.role() = 'authenticated');
-- ...repeat: business, testimonials, team, gallery, faqs, before_afters,
--    seo_settings, pages

CREATE POLICY "self read profile" ON profiles
  FOR SELECT USING (auth.uid() = id);
```

**Storage policies matter too:** the `images` bucket should be public-read, authenticated-write. An open-write bucket is a free file host for the entire internet.

---

## 7. FORM SECURITY (new section — do not skip)

Public forms are attacked. Layered defence:

1. **Honeypot field** — a hidden input real users never fill. If filled → save with `is_spam = true`, return success, send no email.
2. **Server-side rate limit** — max 3 submissions per hashed IP per 10 minutes. Store hashed IPs only, never raw.
3. **Time trap** — reject submissions completed in under ~3 seconds.
4. **Zod validation server-side**, not just in the browser.
5. **Cloudflare Turnstile** (free, no puzzle for users) if spam persists.
6. **Never trust `businessEmail` from the client** — read the notification address from the database.
7. **Email failure must not break the form** — always save to the DB first, mark `email_sent = false` on failure, surface unsent notifications in the dashboard.

---

## 8. SEO REQUIREMENTS

- `generateMetadata` on every page, DB values overriding template defaults
- Canonical URLs; Open Graph + Twitter cards; OG image fallback to logo
- `sitemap.ts` generated from actual published services/pages
- `robots.ts` — **`noindex` on preview/staging deployments**. Indexed staging duplicates are a real SEO problem; gate on `VERCEL_ENV !== 'production'`
- JSON-LD: `LocalBusiness` (name, address, geo, phone, `openingHoursSpecification`), `Service`, `FAQPage`, `BreadcrumbList`
- Real `alt` text on every image (enforced in the dashboard uploader)
- One `h1` per page, logical heading order
- ISR/revalidation: use `revalidatePath` from dashboard Server Actions so edits appear immediately without a rebuild
- Google Search Console verification field is in `seo_settings`

---

## 9. QUALITY BAR (definition of "done" for a template)

A template is not finished until:

- [ ] Lighthouse ≥ 90 performance, ≥ 95 SEO, ≥ 95 accessibility on mobile
- [ ] Works at 320px, 768px, 1024px, 1440px
- [ ] Keyboard navigable; visible focus states; menus close on Escape
- [ ] All images have alt text and correct `sizes`
- [ ] Contact + booking forms submit, save, and email successfully
- [ ] 404 page styled with the template's branding
- [ ] No console errors; `npm run build` passes with zero type errors
- [ ] Text contrast passes WCAG AA
- [ ] Tested with an empty database (no services, no testimonials → graceful empty states, not crashes)

That last one catches more bugs than anything else.

---

## 10. REVISED TIMELINE (8 weeks, realistic)

| Week | Focus | Milestone |
|---|---|---|
| 1 | Setup: Next.js, Tailwind, Supabase project, schema, Resend, git | DB connected, data reads in browser |
| 2 | UI components, color variable system, Header/Footer/MobileMenu | Layout renders with two different themes |
| 3 | Sections part 1: Hero, About, Services, Testimonials, Gallery, CTA | Sections render from seed data |
| 4 | Forms + template system + dynamic renderer + restaurant template | **Restaurant site fully working** |
| 5 | Dashboard: auth, shell, image upload, business info, services CRUD | **MINIMUM SHIPPABLE PRODUCT — you could sell this** |
| 6 | Remaining dashboard CRUD + remaining sections (before/after, pricing, process, FAQ, stats) | Dashboard complete |
| 7 | Templates 2–5 (salon, clinic, law firm, construction) | 5 solid templates |
| 8 | SEO, performance, legal pages, deploy, client docs, demo site | **Production ready** |
| 9+ | Templates 6–10 as time allows, or as clients request | |

**The Week 5 milestone is the real goal.** One excellent template plus a working dashboard is a sellable product. Nine more templates with no clients is a hobby. If a real client appears at Week 5, serve them and build the rest around paid work.

---

## 11. REAL COSTS (v1 was optimistic)

### Your fixed monthly cost

| Item | Cost | Reality |
|---|---|---|
| Vercel Pro | ~$20/mo | Required — the free Hobby plan prohibits commercial use, and client sites are commercial. One Pro account covers multiple projects. |
| Supabase | $0 → $25/mo | Free tier projects **pause after inactivity** and are limited in number. Fine for development and demos; a live client site needs a paid project or a shared paid instance. |
| Resend | $0 → $20/mo | Free allows 100 emails/day and one verified domain. Multiple client domains push you to paid. |
| Domain (yours) | ~$12/yr | |
| Claude Code | subscription you already have | |
| Sentry / Analytics | $0 | Free tiers are sufficient |

**Realistic floor: ~$20–45/month** once you have live clients — not $0. Still trivially cheap versus WordPress hosting stacks.

### Per client

| Item | Cost |
|---|---|
| Domain | $10–15/yr (bill to client) |
| Their share of hosting/DB | ~$0–5/mo depending on tier |
| Your time (after templates exist) | 4–8 hours |

**Price accordingly.** Charge setup plus a monthly care fee — hosting, backups, edits, and support are ongoing work. A one-time fee with lifetime support is how agencies go broke.

### Still a strong position vs WordPress

Faster sites, no plugin licenses, no security patching treadmill, no theme fees, and you own the codebase. The advantage is real — just not literally free.

---

## 12. CLIENT ONBOARDING (revised)

**Before you build anything:** signed agreement covering scope, revision limits, payment schedule, who owns what, hosting terms, and what "support" includes.

```
1. INTAKE (45 min)
   Business details, services + prices, logo, photos, socials,
   color preferences, domain status, competitor sites they like.
   Use a standard intake form — do not gather this over WhatsApp piecemeal.

2. PROVISION (30 min)
   New Supabase project → run schema.sql, triggers.sql, policies.sql
   Create images bucket + policies
   New Vercel project from the repo
   Env vars incl. NEXT_PUBLIC_TEMPLATE_ID and NEXT_PUBLIC_SITE_URL
   Verify client domain in Resend (SPF + DKIM records)

3. CUSTOMIZE (2–5 hrs)
   Seed business info, add services/team/testimonials via dashboard,
   upload images (compress first), set colors, write SEO meta.
   Placeholder images must be properly licensed — Unsplash/Pexels
   with attribution rules respected, or client-supplied only.

4. LAUNCH (30 min)
   Deploy, connect domain, verify HTTPS, test every form end-to-end,
   submit sitemap to Google Search Console, confirm analytics.

5. HANDOVER (45 min)
   Dashboard credentials (client sets their own password),
   walkthrough call + recording, CLIENT-GUIDE.md,
   clear boundary: content edits = client, design changes = paid work.
   Diarize a 2-week check-in.
```

---

## 13. OPERATIONS (missing from v1)

- **Backups:** Supabase paid tiers include automated backups; on free tiers schedule your own `pg_dump`. Losing a client's form submissions is unrecoverable trust damage.
- **Monitoring:** Sentry for runtime errors, plus an uptime check. You need to know a site is down before the client calls.
- **Upstream updates:** keep your master repo as a git remote on each client project so fixes propagate with a pull.
- **Version tags:** tag the master repo (`v1.0`) so you know what version each client is running.
- **Secrets:** the Supabase service-role key is server-only — never in a `NEXT_PUBLIC_` variable, never in a client component. Commit `.env.example` with variable names only.
- **Deletion policy:** decide how long form submissions are retained and state it in the privacy policy.

---

## 14. CONVENTIONS FOR CLAUDE CODE

- Server Components by default; `"use client"` only for interactivity
- Mutations via Server Actions, followed by `revalidatePath`
- All images via `next/image` with explicit `sizes`
- Sections always accept `{ data, colors, variant, label }`
- Validate with Zod on the server, always — client validation is UX only
- Never create a second version of an existing component; extend with a variant
- Run `npm run build` after significant changes and fix all type errors
- Handle empty data everywhere — no crashes when a table has zero rows
- Keep animations subtle; these are business sites
