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
- **Don't start `npm run dev` to verify changes.** The user runs the dev server
  themselves and checks the browser. When a change is ready to verify, describe what to
  check and where, then stop — don't start a dev server to screenshot or click through
  it yourself. The one exception: actively debugging a specific error the user has
  already reported, where reading server logs or console output directly is the
  fastest way to find the cause.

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

## 9. KNOWN GAPS

Deliberately deferred, not overlooked — flagged here instead of fixed during the
dashboard validation audit (2026-07) so they aren't rediscovered as a surprise:

- **Dashboard text-field length caps vs. real content.** Several `max()` limits in
  `src/lib/validation.ts` (e.g. `serviceSchema.description` at 500 chars) are tight
  relative to what real marketing copy tends to run, and there's no character counter
  anywhere warning the user before Save. Not a data-shape mismatch like the bugs this
  audit fixed — just a limit real client content may one day hit with no warning.
- **Required-non-empty schema fields vs. `NOT NULL`-but-not-`''` DB columns.**
  `testimonials.text`, `faqs.question`/`answer`, `team.name`, `services.title` all
  require non-empty in their Zod schema. The DB's `NOT NULL` blocks an actual `NULL`
  but not an empty string, so a row inserted with `''` via some path other than these
  forms (direct SQL, a future import script) would still hit the same silent-block
  pattern as the fixed bugs. Low probability — nothing in this codebase currently
  writes an empty string to any of these columns — but worth knowing if a future
  bulk-import path is added.

## PROGRESS LOG

Completed phases are appended here as they finish.

### 2026-07-24 — Build complete (ROADMAP §10 Week 8 milestone: Production ready)

Core platform, dashboard, and the first 5 templates are done and shipped to the
quality bar in §8:

- **Public site**: dynamic section renderer, all 15 section types, brand-color
  CSS-variable theming, `next/font` per template, legal pages (privacy/terms),
  styled 404, `sitemap.ts`/`robots.ts` with `noindex` gating on non-production.
- **Dashboard**: auth (Supabase email/password), business info, settings
  (logo/favicon/colors with live WCAG AA contrast auditing/socials), and CRUD for
  services, testimonials, team, gallery, FAQs, before/afters, plus the forms inbox
  (filter/read/delete/CSV export) and per-page SEO settings.
  Mutations use Server Actions + `revalidatePath` — dashboard edits appear on the
  public site immediately, no rebuild.
- **Forms**: contact + booking, honeypot + server-side rate limiting + time trap +
  server-side Zod, email-failure-safe (saves to DB first, `email_sent` flag
  surfaced in the dashboard).
- **Templates implemented (5 of 10)**: restaurant, salon, clinic, law-firm,
  construction — each with a seed file under `supabase/seed/`. The remaining five
  ids (`cleaning`, `gym`, `real-estate`, `car-workshop`, `travel`) are registered
  as reserved names only — no `TemplateConfig` behind them yet; selecting one
  fails the build on purpose (`assertValidTemplateId()`). Building these out is
  future work, not a defect in this milestone (ROADMAP §10, Week 9+).
- **Audit pass**: client/server component boundaries, `next/image` correctness,
  `next/font` usage, keyboard navigation/focus-visible, color contrast, and
  icon-button aria-labels were all reviewed; the two real gaps found (inconsistent
  `focus-visible` styling on several dashboard controls, and no code-splitting for
  below-the-fold sections) were fixed. `npm run build` is clean — zero type
  errors, zero warnings.
- **Client-facing docs added**: `docs/INTAKE-FORM.md`, `docs/NEW-CLIENT-SETUP.md`,
  `docs/CLIENT-GUIDE.md`.

Known gaps are tracked in §9 above, not here — they're deliberate deferrals, not
unfinished work from this milestone.
