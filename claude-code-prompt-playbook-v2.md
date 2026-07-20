# Claude Code Prompt Playbook v2 — Template Agency Build

Companion to `ROADMAP.md`. Work through this top to bottom, one step at a time.

---

## HOW TO READ THIS FILE

Every build step has five parts:

| Field | Meaning |
|---|---|
| **MODE** | Which Claude Code permission mode to be in before you send the prompt |
| **PROMPT** | Copy-paste this into Claude Code |
| **EXPECTED OUTPUT** | What should exist when it finishes |
| **VERIFY** | How you personally confirm it worked — do not skip |
| **PROGRESS** | Cumulative % of the whole agency product complete |

Steps marked **🔌 EXTERNAL** are things *you* do in a browser (Supabase, Vercel, etc.), not Claude Code. Each has a click-by-click guide in §C at the bottom.

### The three modes (press Shift+Tab to cycle)

Claude Code has permission modes you cycle with Shift+Tab; the current mode shows in the status line at the bottom of the terminal.

| Mode | Behaviour | Use it for |
|---|---|---|
| **Default** (normal) | Asks before every file edit and command | Most steps. Safest. |
| **Auto-Accept Edits** | Applies file edits without asking; still asks for other commands | Long repetitive builds where you've already committed your work |
| **Plan Mode** | Read-only. Claude explores and proposes a plan; cannot edit source files until you approve | Anything touching schema, auth, routing, SEO, or multi-file refactors |

Shortcuts: `/plan` at the start of a prompt gives you Plan Mode for that one turn without changing the session mode. Watch the status line rather than counting keypresses — from Default, one press is Auto-Accept, two is Plan.

**Rule of thumb used throughout this playbook:**
- Schema, auth, routing, colour system, refactors → **Plan Mode**
- Straightforward component building after a pattern exists → **Default**
- Repetitive batches (templates 6–10, CRUD clones) → **Auto-Accept**, but only immediately after a commit

Docs: https://code.claude.com/docs/en/permission-modes

---

## PROGRESS MAP

```
PHASE 0  Setup & memory            ████                       0% →  5%
PHASE 1  Accounts + database       ████████                   5% → 15%
PHASE 2  UI foundation             ██████████                15% → 27%
PHASE 3  Section components        ████████████████          27% → 47%
PHASE 4  Forms + security          ██████                    47% → 55%
PHASE 5  Template system           ████████                  55% → 65%
PHASE 6  Dashboard                 ██████████████            65% → 82%   ⭐ SELLABLE at 75%
PHASE 7  Templates 2–5             ██████                    82% → 90%
PHASE 8  SEO, deploy, docs         ████████                  90% → 100%
```

---

# PHASE 0 — SETUP & PROJECT MEMORY (0% → 5%)

### 0.0 🔌 EXTERNAL — Install prerequisites
See **§C1**. Node.js LTS, git, Claude Code, GitHub account.
**PROGRESS: 1%**

---

### 0.1 Scaffold the project

**MODE:** Default

**PROMPT:**
```
Create a new Next.js project in this directory using the App Router, TypeScript, TailwindCSS, ESLint, and the src/ directory. Use the current stable Next.js version. Do not overwrite the existing ROADMAP.md or the playbook markdown files. After scaffolding, initialise a git repository, create a .gitignore that excludes .env.local and .env*.local, run the dev server once to confirm it boots, then stop it and make an initial commit "chore: scaffold Next.js project".
```

**EXPECTED OUTPUT:** `package.json`, `src/app/`, `tailwind.config.ts`, `tsconfig.json`, `.gitignore`, a git repo with one commit. Your two markdown files untouched.

**VERIFY:** Run `npm run dev`, open http://localhost:3000, see the Next.js starter page. Run `git log --oneline` — one commit.

**PROGRESS: 2%**

---

### 0.2 Create CLAUDE.md (the highest-leverage step in the whole build)

**MODE:** Plan Mode → approve → let it write

**PROMPT:**
```
Read ROADMAP.md fully. Then create CLAUDE.md in the project root as persistent project memory for future sessions. It must contain:

1. PROJECT: One Next.js codebase deployed once per client, each with its own Supabase project. Business type is chosen by NEXT_PUBLIC_TEMPLATE_ID. Not a multi-client shared database.
2. STACK: Next.js App Router, TypeScript (basic types only), TailwindCSS with CSS-variable brand colours, Supabase (DB/Auth/Storage), Resend, React Hook Form + Zod, Framer Motion (subtle), Lucide, Vercel.
3. STRUCTURE: summarise the folder tree from ROADMAP.md §3.
4. CORE PATTERNS:
   - Every section component takes { data, colors, variant, label }
   - Templates are typed config objects in src/templates/
   - Colours resolve: database value ?? template default, injected as CSS variables
   - Mutations use Server Actions + revalidatePath
   - Zod validation on the server always, client validation is UX only
5. RULES:
   - Server Components by default, "use client" only for interactivity
   - next/image everywhere with explicit sizes
   - Never create a second version of an existing component — add a variant
   - Handle empty data gracefully, never crash on zero rows
   - Service role key is server-only, never NEXT_PUBLIC_
   - Run `npm run build` after significant changes and fix all type errors
6. PROGRESS LOG: a section at the bottom listing completed phases, currently empty.

Also create .env.example listing every environment variable name this project will use, with no real values.
```

**EXPECTED OUTPUT:** `CLAUDE.md` (~100–150 lines), `.env.example`.

**VERIFY:** Open CLAUDE.md and read it yourself. If anything is wrong or missing, fix it now — every later prompt inherits it.

**PROGRESS: 4%**

---

### 0.3 Folder skeleton

**MODE:** Default

**PROMPT:**
```
Read CLAUDE.md and ROADMAP.md §3. Create the complete folder skeleton with placeholder files so imports resolve later: src/app route folders, src/components/{ui,sections,layout,dashboard}, src/templates, src/lib/{supabase,}, src/types, supabase/, docs/, public/images/placeholders/. Add a src/lib/utils.ts with a cn() helper (install clsx and tailwind-merge). Commit as "chore: folder skeleton".
```

**EXPECTED OUTPUT:** Full directory tree, `cn()` utility, clean `npm run build`.

**VERIFY:** `npm run build` passes.

**PROGRESS: 5%**

---

# PHASE 1 — ACCOUNTS & DATABASE (5% → 15%)

### 1.0 🔌 EXTERNAL — Create your Supabase project
Follow **§C2** completely before continuing. You need the project URL and keys in hand.
**PROGRESS: 6%**

---

### 1.1 Write the database schema

**MODE:** Plan Mode (this is schema — mistakes here are expensive)

**PROMPT:**
```
Read ROADMAP.md §6 completely. Create three SQL files:

- supabase/schema.sql — every table exactly as specified (business, profiles, services, testimonials, team, gallery, form_submissions, seo_settings, faqs, before_afters, pages) with all the added columns, the UNIQUE(business_id, slug) constraints, and all indexes.
- supabase/triggers.sql — the set_updated_at function and triggers for business, services, seo_settings, pages.
- supabase/policies.sql — enable RLS on every table, public SELECT policies for content tables, published-only reads for services and pages, and CRITICALLY: form_submissions must be public INSERT only with authenticated-only SELECT and UPDATE. Write out the authenticated ALL policies explicitly for every content table — do not leave "repeat this pattern" comments. Include the profiles self-read policy.

Then create supabase/seed/restaurant.sql with realistic demo data for a restaurant called "Bella Cucina": one business row (include timezone, notification_email, working hours JSONB for all 7 days), 8 services across 3 categories, 5 testimonials, 3 team members, 6 gallery rows, 5 FAQs, and one seo_settings row.

Do not invent columns that aren't in ROADMAP.md §6.
```

**EXPECTED OUTPUT:** 4 SQL files. Policies file should be long (30+ policies) — if it contains "...repeat for other tables", send it back.

**VERIFY:** Read `policies.sql` and confirm `form_submissions` has no public SELECT policy. This is the security check that matters most.

**PROGRESS: 8%**

---

### 1.2 🔌 EXTERNAL — Run the SQL and create the storage bucket
Follow **§C3**.
**PROGRESS: 10%**

---

### 1.3 Supabase clients and types

**MODE:** Plan Mode

**PROMPT:**
```
Install @supabase/supabase-js and @supabase/ssr. Create:

- src/lib/supabase/client.ts — browser client
- src/lib/supabase/server.ts — cookie-based server client, plus getBusinessData() fetching business, services, testimonials, team, gallery, faqs, before_afters in parallel with Promise.all, ordered by sort_order, returning safe empty arrays if a query fails
- src/lib/supabase/admin.ts — service-role client, marked server-only, with a runtime guard that throws if imported in the browser
- src/types/ — TypeScript interfaces for every table in supabase/schema.sql

Env vars: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY. Never expose the service role key to the client.

Finally create a temporary page at /test-db that server-renders the business name, the count of services, and the first 3 service titles, so I can confirm the connection.
```

**EXPECTED OUTPUT:** 3 client files, type files, `/test-db` page.

**VERIFY:** Open http://localhost:3000/test-db — you should see **Bella Cucina** and real service titles. If empty, see **§D1** (troubleshooting).

**PROGRESS: 13%**

---

### 1.4 🔌 EXTERNAL — Resend account
Follow **§C4**.
**PROGRESS: 14%**

---

### 1.5 Email client

**MODE:** Default

**PROMPT:**
```
Install resend. Create src/lib/resend.ts: a configured client using RESEND_API_KEY, a sendNotificationEmail() helper that takes { to, businessName, formType, fields } and renders a clean HTML email with the submitted fields as a table, and returns { success: boolean, error?: string } rather than throwing. Add a temporary API route /api/test-email that sends one test email to an address in an env var TEST_EMAIL, so I can verify delivery.
```

**VERIFY:** Visit `/api/test-email`, check your inbox (and spam folder). Then:
```
Delete /test-db and /api/test-email. Commit as "feat: database and email clients".
```

**PROGRESS: 15%**

---

# PHASE 2 — UI FOUNDATION (15% → 27%)

### 2.1 Base UI components

**MODE:** Default

**PROMPT:**
```
Read CLAUDE.md. Build src/components/ui/: Button (variants primary/secondary/outline/ghost, sizes sm/md/lg, loading state, asChild-style link support), Input, Textarea, Select, Card, Badge, Modal (accessible: focus trap, closes on Escape and backdrop click), Loader, and Accordion. All typed, Tailwind-styled, accepting className via cn(). Create a temporary /test-ui page displaying every component and every variant.
```

**VERIFY:** Open `/test-ui`. Click things. Tab through with the keyboard — focus rings must be visible.

**PROGRESS: 19%**

---

### 2.2 The brand colour system ⭐ CRITICAL

**MODE:** Plan Mode — read the plan carefully before approving

**PROMPT:**
```
Read ROADMAP.md §4. Implement the brand colour system:
1. A resolveColors(template, business) helper: database value ?? template default.
2. Colours injected as CSS custom properties (--color-primary, --color-secondary, --color-accent, --color-background, --color-text) on the root layout element.
3. tailwind.config.ts extended so bg-primary, text-primary, border-accent, bg-background etc. read those variables.
4. A getContrastRatio() utility in src/lib/utils.ts for later WCAG checks in the dashboard.

Update /test-ui to render the full component set twice side by side under two different colour sets, proving the system re-themes without touching component code.
```

**EXPECTED OUTPUT:** Two visibly different colour schemes on one page, same components.

**VERIFY:** This is the linchpin of the entire product. If both halves look the same, or you see hardcoded hex values inside components, stop and fix it before Phase 3.

**PROGRESS: 23%**

---

### 2.3 Layout components

**MODE:** Default

**PROMPT:**
```
Read CLAUDE.md. Build src/components/layout/:
- Header.tsx — logo from business.logo_url with text fallback, nav items from props (supporting highlight CTA), sticky, optional transparent-until-scroll variant
- MobileMenu.tsx — client component, hamburger, slide-in drawer, closes on Escape and on navigation, body scroll lock when open
- Footer.tsx — business info, working hours rendered from the JSONB, social links (only those present), nav links, privacy/terms links, copyright year

All driven by business data, all using the colour variables. Show them on /test-ui.
```

**VERIFY:** Resize the browser to 375px wide. The mobile menu must open, close, and be scroll-locked.

**PROGRESS: 27%**

---

# PHASE 3 — SECTION COMPONENTS (27% → 47%)

Every prompt in this phase starts with this line — paste it each time:

> **Read CLAUDE.md. Every section component takes { data, colors, variant, label }, uses the CSS colour variables, uses next/image with explicit sizes, and renders a graceful empty state when its data array is empty. Check existing sections for consistency first.**

**MODE for all of Phase 3:** Default (switch to Auto-Accept only right after a commit if you want speed)

| Step | Prompt (after the standard opener) | Progress |
|---|---|---|
| **3.1** | `Build Hero.tsx with variants "full-image-overlay" (full-viewport background image, gradient overlay, centred headline/tagline/CTA) and "split-image-text". Use priority loading on the hero image.` | **31%** |
| **3.2** | `Build AboutSection.tsx (variant split-image-text) and StatsSection.tsx (count-up numbers on scroll into view, subtle Framer Motion only).` | **34%** |
| **3.3** | `Build ServicesGrid.tsx with variants "menu-grid" (name, description, price right-aligned, grouped by category), "cards" (image cards), and "pricing-cards" (price and duration emphasised). Cards link to /services/[slug]. Also build ServiceDetail.tsx for the single-service page.` | **38%** |
| **3.4** | `Build TestimonialsSlider.tsx with variants "slider" (auto-advance, pause on hover, swipeable on touch, keyboard arrows) and "cards" (static grid). Star ratings, name, optional photo and service.` | **41%** |
| **3.5** | `Build Gallery.tsx with variants "masonry" and "grid", plus a lightweight lightbox (no external library) with keyboard navigation and Escape to close. Lazy-load all images.` | **43%** |
| **3.6** | `Build TeamGrid.tsx, CTASection.tsx (variants "reservation" and "booking"), MapSection.tsx (renders business.google_maps_embed safely — sanitise, never dangerouslySetInnerHTML raw input), and FAQSection.tsx (accessible accordion reusing the ui/Accordion).` | **45%** |
| **3.7** | `Build BeforeAfter.tsx (drag-to-compare slider using pointer events, keyboard accessible, no library), PricingTable.tsx, ProcessSteps.tsx (numbered, horizontal on desktop, vertical on mobile), and FeaturesList.tsx.` | **47%** |

**VERIFY after each:** view on `/test-ui`, check at 375px and 1440px, commit.

---

# PHASE 4 — FORMS & SECURITY (47% → 55%)

### 4.1 Form infrastructure

**MODE:** Plan Mode (this touches security)

**PROMPT:**
```
Read ROADMAP.md §7. Install react-hook-form, zod, @hookform/resolvers. Build the form infrastructure:
- src/lib/validation.ts — shared Zod schemas for contact and booking, built dynamically from the template config's field list
- src/lib/rate-limit.ts — in-memory rate limiter keyed on a SHA-256 hash of the IP, max 3 submissions per 10 minutes, never storing raw IPs
- A Server Action submitForm(formType, data) that: validates with Zod server-side; checks the honeypot field and the time trap (submitted under 3 seconds = spam); on spam, saves with is_spam true, sends no email, and returns success anyway; otherwise inserts into form_submissions, then reads the notification email from the business table (never from client input) and sends via Resend; sets email_sent accordingly and never fails the submission if the email fails.
```

**PROGRESS: 51%**

---

### 4.2 The form components

**MODE:** Default

**PROMPT:**
```
Read CLAUDE.md. Build ContactForm.tsx and BookingForm.tsx as client components using React Hook Form + Zod, with fields driven by the template config. Include the hidden honeypot input and the render-timestamp for the time trap. Show inline validation errors, a disabled loading state, and a clear success message replacing the form. BookingForm additionally: no past dates, time select, and conditional fields (guests / service / stylist) based on config. Both submit through the submitForm Server Action.
```

**VERIFY (all four must pass):**
1. Submit contact form → success message appears
2. Row appears in Supabase → Table Editor → `form_submissions`
3. Notification email arrives
4. Submit 4 times quickly → the 4th is rate-limited

**PROGRESS: 55%**

---

# PHASE 5 — TEMPLATE SYSTEM (55% → 65%)

### 5.1 Types and the first config

**MODE:** Plan Mode

**PROMPT:**
```
Read ROADMAP.md §5. Create src/types/template.ts with the TemplateConfig and SectionType types exactly as specified (including fonts and labels). Create src/templates/restaurant.ts matching the spec. Create src/lib/templates.ts with a registry, getTemplate(id), and getActiveTemplate() reading NEXT_PUBLIC_TEMPLATE_ID with a safe fallback. Add NEXT_PUBLIC_TEMPLATE_ID=restaurant to .env.local and .env.example.
```

**PROGRESS: 58%**

---

### 5.2 The dynamic renderer ⭐ CRITICAL

**MODE:** Plan Mode

**PROMPT:**
```
Read ROADMAP.md §5. Build the rendering layer:
- src/app/layout.tsx — loads the active template and business data, resolves colours, injects CSS variables, loads the template's fonts via next/font, renders Header and Footer with the template's navigation
- src/app/page.tsx — maps over template.homeSections and renders the matching component from a sectionComponents map, passing variant/label/data/colors, skipping unknown types without crashing
- generateMetadata using template SEO defaults overridden by seo_settings from the database

The home page must fully render the Bella Cucina demo data.
```

**VERIFY:** http://localhost:3000 is now a complete restaurant homepage. Change one colour in the Supabase `business` row, refresh — the site re-themes.

**PROGRESS: 62%**

---

### 5.3 Inner pages

**MODE:** Default

**PROMPT:**
```
Build the remaining public pages: about, services (list) and services/[slug] (detail, with generateStaticParams), gallery, contact, booking, privacy, terms, plus a styled not-found.tsx, error.tsx and loading.tsx. Each page uses the appropriate sections and has generateMetadata. Pages not listed in the active template's pages array should return notFound(). Privacy and terms should be sensible generic templates with clear placeholders for business-specific details.
```

**VERIFY:** Click every nav link. Visit a bad URL — styled 404. Submit both forms from their real pages.

**🎉 MILESTONE — one complete, working business website.** Tag it:
```
Commit all work and create the git tag v0.1-first-template.
```

**PROGRESS: 65%**

---

# PHASE 6 — DASHBOARD (65% → 82%)

### 6.0 🔌 EXTERNAL — Configure Supabase Auth
Follow **§C5**.
**PROGRESS: 66%**

---

### 6.1 Authentication

**MODE:** Plan Mode (auth mistakes are security holes)

**PROMPT:**
```
Set up Supabase Auth with email and password for the dashboard:
- /dashboard/login with a clean branded form
- Next.js middleware protecting every /dashboard route except login, redirecting unauthenticated users to login with a returnTo param
- A server-side session check inside the dashboard layout as a second layer — never rely on middleware alone
- Logout Server Action
- On login, load the user's profiles row to get business_id and role

Then tell me the exact steps to create my first admin user in the Supabase dashboard and to insert the matching profiles row.
```

**VERIFY:** Visit `/dashboard` while logged out → redirected. Log in → reach the dashboard. **Then open `/dashboard` in a private window and confirm you are blocked.**

**PROGRESS: 69%**

---

### 6.2 Dashboard shell

**MODE:** Default

**PROMPT:**
```
Build the dashboard layout: DashboardSidebar (Dashboard, Business, Services, Testimonials, Team, Gallery, FAQs, Before/After, Forms, SEO, Settings) with active-route highlighting, collapsing to a drawer under 1024px; a top bar with business name, a "View site" link, and logout. The dashboard home shows stat cards: unread submissions, services count, testimonials count, gallery count, plus the 5 most recent submissions. The dashboard uses its own neutral admin styling, not the client's brand colours.
```

**PROGRESS: 71%**

---

### 6.3 Image upload (build once, reuse everywhere)

**MODE:** Default

**PROMPT:**
```
Build src/components/dashboard/ImageUpload.tsx: client-side resize and compress before upload (max 1920px wide, JPEG/WebP quality ~82), upload to the Supabase "images" bucket under a path prefix per entity type, show preview and progress, require alt text before saving, allow replace and remove, and return the public URL. Reject files over 10MB and non-image types. Also build SortableList.tsx for drag-to-reorder that persists sort_order.
```

**VERIFY:** Upload a large photo; confirm it lands in Supabase Storage and the stored file is meaningfully smaller than the original.

**PROGRESS: 74%**

---

### 6.4 Business info and settings ⭐ SELLABLE POINT

**MODE:** Default

**PROMPT:**
```
Build /dashboard/business (all business fields, working hours editor with per-day open/close and a closed toggle, timezone select, map embed field, notification email) and /dashboard/settings (logo and favicon via ImageUpload, brand colour pickers for primary/secondary/accent/background/text with a live WCAG contrast warning using getContrastRatio, social links, reset-to-template-defaults button). Save via Server Actions with Zod validation and revalidatePath("/", "layout") so the public site updates immediately.
```

**VERIFY:** Change the business name and primary colour in the dashboard → open the public site → both changed.

**🎉 MILESTONE — this is a sellable product.** A client can now run their own site.

**PROGRESS: 76%**

---

### 6.5 Services CRUD

**MODE:** Default

**PROMPT:**
```
Build /dashboard/services: list with search and category filter, add/edit form (title, auto-generated unique slug, short and long description, price text and numeric, duration, category, image, featured toggle, published toggle), delete with confirmation, and drag-to-reorder via SortableList. All through Server Actions with revalidatePath. Handle the UNIQUE(business_id, slug) constraint with a friendly error rather than a crash.
```

**PROGRESS: 79%**

---

### 6.6 Remaining CRUD

**MODE:** Auto-Accept (commit first — this is repetitive)

**PROMPT:**
```
Following the exact pattern established in /dashboard/services, build: testimonials (name, star rating input, text, photo, service, featured), team (name, role, bio, photo, email, LinkedIn), gallery (multi-file upload, required alt text, category, reorder), faqs (question, answer, reorder), and before_afters (paired image upload, title, description, reorder). Extract shared logic into a reusable CrudList component rather than duplicating code five times.
```

**PROGRESS: 81%**

---

### 6.7 Submissions and SEO pages

**MODE:** Default

**PROMPT:**
```
Build /dashboard/forms: newest-first list, filter by type and read/unread, spam hidden behind a toggle, expandable detail view of the JSONB data, mark read/unread, delete, a warning badge where email_sent is false, and CSV export. Build /dashboard/seo: per-page title/description/keywords with character counters and Google-style previews, OG image upload, Google site verification and analytics ID fields, upserting into seo_settings.
```

**VERIFY:** Submit a form on the public site → it appears in the dashboard as unread.

Tag it: `Commit and tag v0.2-dashboard-complete.`

**PROGRESS: 82%**

---

# PHASE 7 — TEMPLATES 2–5 (82% → 90%)

**MODE:** First template in Default; once the pattern is proven, Auto-Accept (after committing).

One template per prompt. Never batch them.

**Template prompt pattern:**
```
Read CLAUDE.md, src/types/template.ts, and src/templates/restaurant.ts as the reference. Create src/templates/<ID>.ts and register it in src/lib/templates.ts. Create supabase/seed/<ID>.sql with realistic demo data. Then set NEXT_PUBLIC_TEMPLATE_ID to it, run the site, and fix or build any missing section variant it needs. Spec: <SPEC BELOW>
```

| # | Template | Spec to paste | Progress |
|---|---|---|---|
| 7.1 | **salon** | Gold/dark-navy, elegant serif headings. Sections: hero split-image-text, services pricing-cards, before-after slider, gallery grid, testimonials cards, team cards ("Our Stylists"), cta booking. Booking fields: name, email, phone, service, stylist, date, time, notes. | **84%** |
| 7.2 | **clinic** | Calm blue/white, high trust, clean sans throughout. Sections: hero split, features list, services cards ("Our Treatments"), team cards ("Our Doctors"), stats, faq, cta booking, map. Booking: name, email, phone, service, date, time, notes. No gallery. | **86%** |
| 7.3 | **law-firm** | Dark navy and gold, authoritative serif. Sections: hero full-image-overlay, stats, services cards ("Practice Areas"), process steps, team cards ("Our Attorneys"), testimonials cards, faq, cta consultation, map. Booking disabled — contact form only, with a "case type" field. | **88%** |
| 7.4 | **construction** | Bold orange/charcoal, heavy geometric sans. Sections: hero full-image-overlay, stats, services cards, process steps, gallery masonry ("Our Projects"), before-after, testimonials slider, cta "Get a Free Quote". Contact form includes project type and budget range. | **90%** |

**VERIFY each:** switch `NEXT_PUBLIC_TEMPLATE_ID`, restart dev server, click every page, check 375px, then commit.

*(Templates 6–10 — cleaning, gym, real-estate, car-workshop, travel — use the same pattern after launch. They do not block going live.)*

---

# PHASE 8 — SEO, PERFORMANCE, DEPLOY (90% → 100%)

### 8.1 SEO

**MODE:** Plan Mode (SEO-sensitive routing)

**PROMPT:**
```
Read ROADMAP.md §8. Implement complete SEO: sitemap.ts generated from published services and pages; robots.ts that returns noindex for any non-production deployment (gate on VERCEL_ENV); canonical URLs from NEXT_PUBLIC_SITE_URL; Open Graph and Twitter cards on every page with logo fallback; JSON-LD for LocalBusiness (name, address, geo, phone, openingHoursSpecification from working_hours), Service, FAQPage and BreadcrumbList; single h1 per page; Google site verification meta from seo_settings.
```

**PROGRESS: 93%**

---

### 8.2 Performance and accessibility

**MODE:** Plan Mode

**PROMPT:**
```
Audit and fix: convert unnecessary client components back to server components; verify every next/image has correct sizes and dimensions; next/font for all fonts; lazy-load below-the-fold sections; ensure keyboard navigation and visible focus everywhere; verify colour contrast; add aria labels to icon-only buttons. Then run `npm run build` and fix every error and warning. Report anything you could not fix.
```

**VERIFY:** Chrome DevTools → Lighthouse → Mobile. Target ≥90 performance, ≥95 SEO, ≥95 accessibility. Also test the site with an **empty database** — no crashes.

**PROGRESS: 95%**

---

### 8.3 🔌 EXTERNAL — GitHub and Vercel deploy
Follow **§C6** and **§C7**.
**PROGRESS: 98%**

---

### 8.4 Documentation and client kit

**MODE:** Default

**PROMPT:**
```
Read ROADMAP.md §12 and §13. Create docs/NEW-CLIENT-SETUP.md — the complete launch checklist with exact commands and dashboard steps for provisioning a new client. Create docs/CLIENT-GUIDE.md — a non-technical guide for business owners on using their dashboard, written plainly with no jargon. Create docs/INTAKE-FORM.md — everything to collect from a client before starting. Update CLAUDE.md's progress log to reflect that the build is complete.
```

**🎉 PROGRESS: 100% — production ready.**
Tag: `Commit and tag v1.0.`

---

# §C — EXTERNAL SETUP GUIDES (click by click)

## C1. Local prerequisites

1. **Node.js** — download the LTS version from https://nodejs.org and install. Verify in a terminal: `node -v` (should print v20 or higher) and `npm -v`.
2. **Git** — https://git-scm.com/downloads. Verify: `git --version`. Then set your identity:
   ```
   git config --global user.name "Your Name"
   git config --global user.email "you@email.com"
   ```
3. **GitHub account** — https://github.com/signup. Free is fine.
4. **Claude Code** — install per https://code.claude.com/docs/en/overview, then run `claude` inside your project folder and sign in with your subscription.

---

## C2. Create the Supabase project

1. Go to https://supabase.com → **Start your project** → sign in with GitHub.
2. **New project**. Name it `bella-cucina-dev` (this one is your development/demo database).
3. **Database password** — generate a strong one and save it in your password manager immediately. You cannot view it again.
4. **Region** — pick the one closest to your users. For Pakistan/South Asia, Singapore or Mumbai.
5. Wait ~2 minutes for provisioning.
6. Go to **Project Settings → API** (or **Data API** / **API Keys** depending on dashboard version) and copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon / public** key (newer dashboards call this the **publishable** key) → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role** key (newer: **secret** key) → `SUPABASE_SERVICE_ROLE_KEY`
7. Create `.env.local` in your project root:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...        # or sb_publishable_...
   SUPABASE_SERVICE_ROLE_KEY=eyJ...            # or sb_secret_...
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   NEXT_PUBLIC_TEMPLATE_ID=restaurant
   ```

> ⚠️ **The service role key bypasses all Row Level Security.** It must never appear in a `NEXT_PUBLIC_` variable, in client components, or in a git commit. If it ever leaks, rotate it in Supabase immediately.

> ⚠️ **Free-tier projects pause after inactivity.** Fine for development. A live client site must be on a paid project or your client's site will go down.

---

## C3. Run the SQL and create the storage bucket

**Run the schema:**
1. Supabase dashboard → **SQL Editor** → **New query**.
2. Paste the entire contents of `supabase/schema.sql` → **Run**. Expect "Success. No rows returned."
3. Repeat for `supabase/triggers.sql`, then `supabase/policies.sql`, then `supabase/seed/restaurant.sql` — **in that order**.
4. Go to **Table Editor** and confirm the tables exist and `business` has one row.

If you get an error, copy the full message into Claude Code: *"Running schema.sql produced this error: [paste]. Fix the SQL."*

**Create the storage bucket:**
1. **Storage** → **New bucket** → name it exactly `images` → toggle **Public bucket** ON → create.
2. **Storage → Policies** → on the `images` bucket, add:
   - SELECT allowed for everyone (public read)
   - INSERT, UPDATE, DELETE allowed for `authenticated` only

A publicly writable bucket is a free file host for the whole internet — do not skip the write policy.

---

## C4. Resend

1. https://resend.com → sign up.
2. **API Keys** → **Create API Key** → permission "Sending access" → copy it once (shown only once).
3. Add to `.env.local`:
   ```
   RESEND_API_KEY=re_xxxxx
   TEST_EMAIL=you@youremail.com
   ```
4. **For development only** you may send from `onboarding@resend.dev` to your own address without verifying a domain.
5. **Before any client launch**, verify a domain: **Domains** → **Add Domain** → enter the client's domain → Resend shows DNS records (SPF/TXT, DKIM, and a return-path record). Add them at the domain's DNS provider → click **Verify**. Propagation is usually minutes but can take hours.
   Then set `EMAIL_FROM=website@clientdomain.com`.

Without domain verification, notification emails will land in spam — the fastest way to lose a client's trust.

---

## C5. Supabase Auth configuration

1. **Authentication → Providers** → ensure **Email** is enabled.
2. Turn **OFF** "Enable email signups" (only you create dashboard users — public signup would let anyone into a client's admin).
3. **Authentication → URL Configuration** → set **Site URL** to `http://localhost:3000` for now; add the production domain later. Add both to **Redirect URLs**.
4. Create your admin user: **Authentication → Users → Add user** → email + password → tick **Auto Confirm User**.
5. Copy that user's UUID, then in **SQL Editor**:
   ```sql
   INSERT INTO profiles (id, business_id, full_name, role)
   VALUES ('PASTE-USER-UUID', (SELECT id FROM business LIMIT 1), 'Admin', 'admin');
   ```

---

## C6. GitHub

1. https://github.com/new → repository name `business-templates` → **Private** → do **not** add a README → Create.
2. In your project folder:
   ```
   git remote add origin https://github.com/YOURNAME/business-templates.git
   git branch -M main
   git push -u origin main
   ```
3. **Before pushing, confirm `.env.local` is not tracked:**
   ```
   git status --porcelain | grep env
   ```
   If `.env.local` appears, stop and fix `.gitignore` first. Secrets in git history are painful to remove.

---

## C7. Vercel deploy

1. https://vercel.com → sign up **with GitHub**.
2. **Add New → Project** → import `business-templates`.
3. Framework preset: Next.js (auto-detected). Leave build settings default.
4. **Environment Variables** — add every one from `.env.local`, but:
   - `NEXT_PUBLIC_SITE_URL` = your production URL (e.g. `https://bella-cucina.vercel.app`, later the real domain)
   - `SUPABASE_SERVICE_ROLE_KEY` — mark it for Production/Preview, never expose it in the client
5. **Deploy**. First build takes 1–3 minutes.
6. If the build fails, copy the entire log into Claude Code: *"My Vercel build failed with this log: [paste]. Diagnose the root cause and fix it."*
7. After deploying, go back to **Supabase → Authentication → URL Configuration** and add the Vercel URL to Site URL and Redirect URLs, or dashboard login will break in production.

**Custom domain (per client):**
1. Vercel project → **Settings → Domains** → add the domain.
2. Vercel shows the DNS records. At the registrar (Namecheap, GoDaddy, Cloudflare):
   - Root domain → **A record** to the IP Vercel gives you
   - `www` → **CNAME** to the value Vercel gives you
3. Wait for propagation; HTTPS is issued automatically.
4. Update `NEXT_PUBLIC_SITE_URL` to the real domain and redeploy, or canonical URLs and the sitemap will point at the wrong host.

> ⚠️ **Vercel's free Hobby plan does not permit commercial use.** Client sites need a paid plan. Verify current terms at https://vercel.com/pricing before your first paid client.

---

# §D — TROUBLESHOOTING

**D1. `/test-db` renders empty**
- Is `.env.local` in the project root, and did you restart `npm run dev` after creating it? Env changes require a restart.
- Did `seed/restaurant.sql` actually run? Check Table Editor.
- RLS blocking reads: confirm the public SELECT policy exists on `business`.
- Prompt: *"getBusinessData returns empty. Check the Supabase client config, the env vars, and which RLS policies apply. Diagnose before changing code."*

**D2. Emails not arriving**
- Check spam. In dev, send only to your own address unless a domain is verified.
- Check the Resend dashboard logs for the actual delivery status.
- Check `email_sent` on the row in `form_submissions`.

**D3. Claude Code keeps failing the same fix**
Stop. `git checkout .` to discard, `/clear` the session, then re-prompt with a precise description of the symptom rather than the suspected cause.

**D4. Something that worked is now broken**
`git diff` to see what changed, `git checkout -- path/to/file` to restore, then add a rule to CLAUDE.md so it doesn't recur.

**D5. Session hygiene**
Start each session in the project folder so CLAUDE.md loads. End each session with: *"Update the progress log in CLAUDE.md with what we completed and what's next."*
