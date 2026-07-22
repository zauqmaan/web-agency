@AGENTS.md

# Business Website Template Agency — Project Memory

> Architecture blueprint: `ROADMAP.md`. Build prompts: `claude-code-prompt-playbook-v2.md`.
> This file is the short version — read it first, go to ROADMAP for schema and detail.

---

## 1. PROJECT

**One Next.js codebase, deployed once per client, each with its own Supabase project.**

```
agency-template (ONE repo, the master)
        │
        ├── deploy → bella-cucina.com   + Supabase project A
        ├── deploy → glow-salon.com     + Supabase project B
        └── deploy → apex-law.com       + Supabase project C
```

Every client site runs the **same code** — only the env vars, the database, and
`NEXT_PUBLIC_TEMPLATE_ID` differ. That one variable selects which business type
(restaurant, salon, clinic, …) the deployment renders.

**This is NOT a multi-client shared database.** Each deployment serves exactly one
business and reads a single `business` row. `business_id` is kept on every table for
data-isolation safety and so a future move to shared multi-tenancy wouldn't require a
schema rewrite — but no code should ever resolve a tenant from the domain or the URL.

The public site lives at the root (`/about`, `/services`), not under `/[template]/`.
`/preview/[template]` exists only for local demos and must be `noindex`.

---

## 2. STACK

| Layer | Choice |
|---|---|
| Framework | **Next.js 16** (App Router) — see §7, this is not Next 14 |
| Language | TypeScript — **basic types only**: interfaces + props. No advanced generics. |
| Styling | **TailwindCSS v4** with CSS-variable brand colours (§5) |
| Database | Supabase — Postgres + Auth + Storage |
| Email | Resend |
| Forms | React Hook Form + Zod |
| Animation | Framer Motion — **subtle only**, these are business sites |
| Icons | Lucide React |
| Hosting | Vercel |
| Errors | Sentry (free tier) |

---

## 3. STRUCTURE

```
src/
├── app/
│   ├── layout.tsx                  # injects brand CSS variables (§5)
│   ├── page.tsx                    # renders active template home via dynamic renderer
│   ├── (site)/                     # about, services, services/[slug], gallery,
│   │                               # contact, booking, privacy, terms, not-found
│   ├── dashboard/                  # login, business, services, testimonials, team,
│   │                               # gallery, faqs, forms, seo, settings
│   ├── preview/[template]/         # local demos only — noindex
│   ├── sitemap.ts  robots.ts  error.tsx  loading.tsx
│
├── components/
│   ├── ui/          Button, Input, Textarea, Select, Card, Badge, Modal, Loader
│   ├── sections/    Hero, AboutSection, ServicesGrid, ServiceDetail,
│   │                TestimonialsSlider, TeamGrid, Gallery, CTASection, ContactForm,
│   │                BookingForm, MapSection, StatsSection, FAQSection, FeaturesList,
│   │                PricingTable, ProcessSteps, BeforeAfter
│   ├── layout/      Header, Footer, MobileMenu, DashboardSidebar
│   └── dashboard/   ImageUpload, DataTable, CrudList, ColorPicker,
│                    FormSubmissions, SortableList
│
├── templates/       restaurant.ts, salon.ts, clinic.ts, law-firm.ts, construction.ts,
│                    cleaning.ts, gym.ts, real-estate.ts, car-workshop.ts, travel.ts
│
├── lib/
│   ├── supabase/    client.ts, server.ts, admin.ts, types.ts
│   ├── resend.ts  rate-limit.ts  validation.ts  seo.ts  utils.ts (cn helper)
│
└── types/           business.ts, service.ts, testimonial.ts, template.ts

supabase/            schema.sql, policies.sql, triggers.sql, seed/
public/images/placeholders/
```

There is **no `tailwind.config.ts`** — Tailwind v4 is configured in CSS. See §5.

---

## 4. CORE PATTERNS

**Every section component takes `{ data, colors, variant, label, images }`.** No
exceptions — this uniformity is what makes new templates cheap. `images` is the active
template's `images` map (e.g. `images.hero`), forwarded so a section can fall back to
template artwork when the database has none; `label` and `images` are optional. A
template asks for a section type and a variant string; the renderer looks up the
component and passes the same props to every one.

```tsx
const sectionComponents: Record<SectionType, React.ComponentType<SectionProps>> = {
  hero: Hero, about: AboutSection, services: ServicesGrid, /* ... */
}

{template.homeSections.map((s, i) => {
  const Component = sectionComponents[s.type]
  if (!Component) return null            // never crash on a bad config
  return <Component key={i} data={data} colors={colors} variant={s.variant}
                    label={s.label} images={template.images} />
})}
```

**Templates are typed config objects** in `src/templates/`, conforming to
`TemplateConfig` in `src/types/template.ts`. Nothing more — no template-specific
components, no template-specific branches inside shared components. A template
declares its colours, fonts, pages, `homeSections`, navigation, form fields, SEO
defaults, and `labels` (e.g. services → "Menu" for a restaurant, "Practice Areas"
for a law firm).

**Colours resolve database-first, template-fallback**, then inject as CSS variables:

```ts
const colors = {
  primary:   business.primary_color   ?? template.colors.primary,
  secondary: business.secondary_color ?? template.colors.secondary,
  accent:    business.accent_color    ?? template.colors.accent,
}
```

**Mutations use Server Actions + `revalidatePath`.** Dashboard edits must appear on
the public site immediately, without a rebuild.

**Zod validation on the server, always.** Client-side validation is UX only — it can
be bypassed trivially. Server Actions are reachable by direct POST, so every one of
them re-validates and re-checks auth. Shared schemas live in `src/lib/validation.ts`.

---

## 5. BRAND COLOURS (Tailwind v4)

The linchpin of the whole template system. Tailwind v4 has **no JS config file** —
theme tokens are declared in CSS with `@theme`.

Two variable namespaces, deliberately kept separate so nothing self-references:
`--color-*` is Tailwind's token namespace; `--brand-*` holds the runtime values.

```css
/* src/app/globals.css */
@import "tailwindcss";

@theme inline {
  --color-primary:    var(--brand-primary);
  --color-secondary:  var(--brand-secondary);
  --color-accent:     var(--brand-accent);
  --color-background: var(--brand-background);
  --color-text:       var(--brand-text);
}
```

```tsx
/* src/app/layout.tsx — resolved values injected per deployment */
<body
  style={{
    '--brand-primary':    colors.primary,
    '--brand-secondary':  colors.secondary,
    '--brand-accent':     colors.accent,
    '--brand-background': colors.background,
    '--brand-text':       colors.text,
  } as React.CSSProperties}
>
```

Components then use `bg-primary`, `text-accent`, `border-secondary` normally and
re-theme instantly.

**Contrast must meet WCAG AA.** The dashboard colour picker warns on poor contrast —
without it clients will make their own site unreadable.

---

## 6. RULES

- **Server Components by default.** `"use client"` only where there is real
  interactivity — state, effects, event handlers, browser APIs. Push the boundary as
  far down the tree as possible.
- **`next/image` everywhere, with explicit `sizes`.** Never a raw `<img>`. Every image
  needs real `alt` text; the dashboard uploader enforces it.
- **Never create a second version of an existing component — add a variant.** No
  `HeroNew`, no `ServicesGridAlt`. If a template needs a different look, that is a new
  `variant` string handled inside the existing component.
- **Handle empty data gracefully.** Zero services, zero testimonials, zero gallery rows
  must render a sensible empty state, never a crash. Test against an empty database —
  this catches more bugs than anything else.
- **The service role key is server-only.** Never `NEXT_PUBLIC_`, never imported into a
  Client Component. `src/lib/supabase/admin.ts` is server-only by construction.
- **Run `npm run build` after significant changes and fix all type errors.** Zero type
  errors, zero console errors. Do not leave a broken build for the next session.

Also worth holding onto:

- Public forms are attacked within weeks. Honeypot + server-side rate limit (hashed
  IPs, never raw) + time trap + server Zod. See ROADMAP §7.
- The rate limiter in `src/lib/rate-limit.ts` is **in-memory, so per-instance**. On
  Vercel's serverless runtime each lambda has its own map and cold starts wipe it, so
  the count does **not** hold across instances — treat it as one cheap layer among the
  four above, not a hard guarantee. `submitForm` already writes `ip_hash` (salted
  SHA-256) on every row; the upgrade path, if spam becomes a real production problem, is
  a DB-backed limit keyed on that `ip_hash` (or Turnstile), which holds across instances.
- Never trust a notification address sent from the client — read it from the database.
- Email failure must not break a form: save to the DB first, mark `email_sent = false`
  on failure, surface it in the dashboard.
- `form_submissions` is **insert-only** for the public. Reading is authenticated-only.

---

## 7. NEXT.JS 16 GOTCHAS

This project runs **Next.js 16.2.10 / React 19.2 / Tailwind v4**. Training data is
mostly Next 14. Before writing framework code, read the matching doc in
`node_modules/next/dist/docs/` — it is version-matched to what is installed.

The differences that will actually bite:

| Thing | Next 16 reality |
|---|---|
| `params`, `searchParams`, `cookies()`, `headers()`, `draftMode()` | **All async.** Synchronous access was removed — `await` them. |
| Page/layout prop types | `npx next typegen` generates `PageProps<'/services/[slug]'>`, `LayoutProps`, `RouteContext`. |
| `revalidatePath` | Still correct for Server Action mutations. Use it. |
| `revalidateTag` | Now requires a 2nd `cacheLife` arg: `revalidateTag('services', 'max')`. Single-arg form is a type error. |
| `updateTag` / `refresh` | New. `updateTag` gives read-your-writes (good for dashboard edits); `refresh()` refreshes the client router. |
| `middleware.ts` | Deprecated → renamed **`proxy.ts`**, exporting `proxy()`. Node runtime only, not configurable. Relevant to Supabase session refresh. |
| `images.domains` | Deprecated → use `images.remotePatterns`. Needed for Supabase Storage image URLs. |
| `images.qualities` | Defaults to `[75]` only. Other `quality` values coerce to the nearest allowed. |
| `next lint` | Removed. `package.json` uses `"lint": "eslint"`. `next build` no longer lints. |
| Turbopack | Default for `next dev` and `next build`. No `--turbopack` flag needed. |
| Tailwind | v4 — CSS-first. `@import "tailwindcss"` + `@theme`. A `tailwind.config.ts` would be ignored. |
| Parallel routes | Every slot now needs an explicit `default.tsx` or the build fails. |

---

## 8. QUALITY BAR

A template is not done until: Lighthouse ≥ 90 performance / ≥ 95 SEO / ≥ 95
accessibility on mobile; works at 320 / 768 / 1024 / 1440px; keyboard navigable with
visible focus and Escape-to-close menus; all images have alt text and correct `sizes`;
contact and booking forms save **and** email; 404 styled with template branding;
`npm run build` clean; contrast passes WCAG AA; and it survives an empty database.

---

## PROGRESS LOG

Completed phases are appended here as they finish.

_No phases completed yet._
