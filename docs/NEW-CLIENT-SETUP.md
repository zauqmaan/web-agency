# New Client Setup

The complete launch checklist for taking on a new client, from signed agreement to
live site. Follow it in order — each step assumes the previous one is done. See
`ROADMAP.md` §12–13 for the reasoning behind this process; this file is the
step-by-step execution of it.

Before you start: a signed agreement covering scope, revision limits, payment
schedule, who owns what, hosting terms, and what "support" includes. Don't build
anything without one.

**Currently implemented templates:** `restaurant`, `salon`, `clinic`, `law-firm`,
`construction`. The other five ids that appear in `.env.example`
(`cleaning`, `gym`, `real-estate`, `car-workshop`, `travel`) are reserved names with
no `TemplateConfig` behind them yet — setting `NEXT_PUBLIC_TEMPLATE_ID` to one of
those fails the build (`assertValidTemplateId()` in `next.config.ts` throws on
purpose, see §5 of `ROADMAP.md`). Only offer a client one of the five working
templates until more are built.

---

## 0. Intake

Run the client through `docs/INTAKE-FORM.md` (roughly 45 minutes) before touching
any code or infrastructure. Get everything in writing in one pass — chasing details
over WhatsApp piecemeal is how this process falls apart. Do not proceed to step 1
until you have every required field from that form.

---

## 1. Fork the repo for this client

Each client gets their own Git repository, cloned from this master template, so
their site can diverge (content, minor tweaks) while still being able to pull
framework fixes from upstream later (`ROADMAP.md` §13).

```bash
git clone <this-repo-url> <client-slug>-site
cd <client-slug>-site
git remote rename origin upstream
add a new reporistory with name <client-slug>-site and then you got new repo URL
git remote add origin <new-empty-client-repo-url>
git push -u origin main
```

Tag the commit you're branching from, so you always know which upstream version a
client is running:

```bash
git tag -a client-launch -m "brother-termite launch baseline"
git push origin client-launch
```

To pull a later fix from the master template into an existing client repo:

```bash
git fetch upstream
git merge upstream/main   # or: git cherry-pick <commit>
```

---

## 2. Provision the Supabase project

1. [supabase.com/dashboard](https://supabase.com/dashboard) → **New project**. Pick
   a region close to the client's customers. Note the generated database password
   somewhere safe (a password manager, not the repo).
2. Wait for provisioning to finish, then go to **Project Settings → API** and copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **Publishable key** (Supabase's current name for the anon key) →
     `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
   - **Service role key** → `SUPABASE_SERVICE_ROLE_KEY` — keep this out of anywhere
     client-facing; it bypasses Row Level Security entirely.
3. Open the **SQL Editor** and run these three files from `supabase/`, **in this
   exact order**, pasting each file's full contents and clicking Run:
   1. `schema.sql` — creates every table
   2. `triggers.sql` — `updated_at` automation
   3. `policies.sql` — Row Level Security policies **and** creates the `images`
      storage bucket (public-read, authenticated-write)

   Do **not** run anything in `supabase/migrations/` for a new project — every file
   in there is a backfill for projects created before `schema.sql` already
   included that table/column. A brand-new project gets it all from `schema.sql`.

4. Create the business row. In the SQL Editor:

   ```sql
   insert into business (name, template_id, notification_email, timezone)
   values ('Bella Cucina', 'restaurant', 'owner@bellacucina.com', 'Europe/London')
   returning id;
   ```

   `template_id` must match `NEXT_PUBLIC_TEMPLATE_ID` exactly (see the list at the
   top of this file). Copy the returned `id` — you need it in the next step and for
   `NEXT_PUBLIC_SITE_URL`-adjacent config. Everything else on this row (address,
   phone, hours, colors, socials…) gets filled in later through the dashboard, not
   here — this insert only needs to satisfy the `NOT NULL` columns so the site has
   something to render.

5. Create the client's dashboard login. Go to **Authentication → Users → Add
   user**, enter the client's email, and choose **"Send invite"** rather than
   setting a password yourself — that emails them a Supabase-hosted link to set
   their own password (this app has no custom self-service password page, so the
   reset flow is Supabase's default one; after setting a password they log in
   normally at `/dashboard/login`). Copy the new user's UUID from the Users list.

6. Link that auth user to the business. `profiles` has no public insert policy on
   purpose (`ROADMAP.md` §6) — this insert has to happen here, in the SQL Editor,
   which runs with elevated privileges:

   ```sql
   insert into profiles (id, business_id, full_name, role)
   values ('<auth-user-uuid-from-step-5>', '<business-id-from-step-4>', 'Client Name', 'admin');
   ```

---

## 3. Configure environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Where it comes from |
|---|---|
| `NEXT_PUBLIC_TEMPLATE_ID` | One of the 5 working template ids above |
| `NEXT_PUBLIC_SITE_URL` | The client's final domain, e.g. `https://bella-cucina.com` — no trailing slash |
| `NEXT_PUBLIC_SUPABASE_URL` | Step 2.2 |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Step 2.2 |
| `SUPABASE_SERVICE_ROLE_KEY` | Step 2.2 — server-only, never commit this |
| `RESEND_API_KEY` | Resend dashboard → API Keys |
| `RESEND_FROM_EMAIL` | An address on a domain verified in Resend — see step 6 |
| `IP_HASH_SALT` | Generate a fresh random value per client: `openssl rand -hex 32` |

Leave `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` and the Sentry
variables blank unless this client needs them (see `ROADMAP.md` §7 — add Turnstile
only if honeypot + rate limiting prove insufficient).

`.env.local` is gitignored — it never gets committed, for this client or any other.

---

## 4. Local verification

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` — the home page should render with the seeded
business name and the chosen template's layout, even with no services/testimonials
yet (empty states, not crashes — `ROADMAP.md` §9). Visit
`http://localhost:3000/dashboard/login` and confirm you can reach the login page.
Don't log in with the client's own invite — that consumes their one-time
invite link. If you need to poke around the dashboard yourself, create a second
`profiles` row for a throwaway internal account instead.

Before deploying:

```bash
npm run build
```

Must complete with zero type errors and zero warnings. Fix anything that fails
here before it becomes the client's problem in production.

---

## 5. Deploy to Vercel

1. [vercel.com](https://vercel.com) → **Add New… → Project** → import the client's
   new repo from step 1.
2. In **Project Settings → Environment Variables**, add every variable from step 3
   (all of them, for the Production environment at minimum). `VERCEL_ENV` is
   injected automatically — don't set it yourself.
3. Deploy. Once it's live on the `*.vercel.app` URL, sanity-check the same things
   you checked locally in step 4.
4. **Project Settings → Domains** → add the client's domain. Vercel shows the exact
   DNS records to add (A record or CNAME depending on whether it's an apex domain
   or a subdomain). Give those to whoever controls the client's DNS (often the
   client themselves, via their registrar). HTTPS provisions automatically once DNS
   resolves — this can take anywhere from minutes to ~48 hours depending on DNS
   propagation.

---

## 6. Verify the sending domain in Resend

1. [resend.com/domains](https://resend.com/domains) → **Add Domain** → the client's
   domain.
2. Add the SPF and DKIM records Resend gives you to the same DNS zone as step 5.
3. Wait for Resend to show the domain as verified (can take a few hours for DNS to
   propagate).
4. Set `RESEND_FROM_EMAIL` to an address on that now-verified domain (e.g.
   `noreply@bella-cucina.com`) in Vercel's environment variables, then redeploy.

**Stopgap for an earlier soft-launch:** if the client's domain isn't ready yet but
you need forms working for a preview/demo, you can temporarily send from an
address on your own already-verified agency domain — just remember to switch
`RESEND_FROM_EMAIL` over once the client's domain verifies, and redeploy.

---

## 7. Customize content through the dashboard

Log in as the client (or your own throwaway admin account from step 4) and work
through each dashboard page — see `docs/CLIENT-GUIDE.md` for what each one does in
plain language. In roughly the order a fresh site needs them:

1. **Business** — name, tagline, description, contact details, address, working
   hours, Google Maps embed, notification email (where form submissions get
   emailed).
2. **Settings** — logo, favicon, brand colors (watch the WCAG AA contrast badges —
   don't ship a failing pairing), social links.
3. **Services**, **Team**, **Testimonials**, **Gallery**, **FAQs**, **Before/After**
   — whichever of these the template uses (check `template.homeSections` in
   `src/templates/<template-id>.ts` if unsure what's wired up). Every image upload
   asks for alt text except logo/favicon — write real, specific alt text, not
   filenames.
4. **SEO** — per-page title/description (watch the character-count guidance and
   Google preview), Google Search Console verification string, Google Analytics
   ID.

Placeholder/stock images must be properly licensed — Unsplash/Pexels with
attribution respected, or client-supplied only (`ROADMAP.md` §12). The uploader
auto-compresses and resizes on upload; max file size is 10 MB per image.

---

## 8. Pre-launch QA

Work through the full `ROADMAP.md` §9 quality bar before calling this done:

- [ ] Lighthouse ≥ 90 performance, ≥ 95 SEO, ≥ 95 accessibility (mobile)
- [ ] Works at 320px, 768px, 1024px, 1440px
- [ ] Keyboard navigable; visible focus states; menus close on Escape
- [ ] Every image has real alt text and a correct `sizes`
- [ ] Contact form: submit it for real, confirm the row appears in
      **Dashboard → Forms** and the notification email arrives
- [ ] Booking form (if the template has one): same check
- [ ] 404 page is styled with the template's branding, not a generic error
- [ ] No console errors; `npm run build` passes clean
- [ ] Text contrast passes WCAG AA (Settings page badges all green)
- [ ] Empty-state check: temporarily confirm a section with zero rows doesn't
      crash (usually already true from step 4, but re-check anything you seeded
      directly via SQL)

---

## 9. Launch

1. Confirm the domain from step 5 resolves and HTTPS is live (padlock, no browser
   warning).
2. Re-test the contact and booking forms **on the live domain**, not just
   `*.vercel.app` — end to end: submit → row saved → email received.
3. Confirm `https://<client-domain>/robots.txt` does **not** say `Disallow: /` —
   `robots.ts` gates `noindex` on `VERCEL_ENV !== 'production'`, so this should
   resolve itself once the domain is attached to the Production deployment, but
   verify it rather than assume it.
4. Submit `https://<client-domain>/sitemap.xml` to Google Search Console.
5. Confirm the Google Analytics ID (if the client has one) is showing traffic.

---

## 10. Handover

1. If you haven't already, send the client their Supabase Auth invite (step 2.5) —
   they set their own password, you never know it.
2. Walkthrough call, recorded if the client wants a copy to refer back to.
3. Send `docs/CLIENT-GUIDE.md` (or a copy of it — it's written for them, not for
   you).
4. State the support boundary plainly: content edits (text, images, prices, hours)
   are self-service through their dashboard; design/structural changes are paid
   work through you.
5. Put a 2-week check-in on your calendar now, before you move on to the next
   client.

---

## Ongoing operations (after launch)

Keep these running for every live client — see `ROADMAP.md` §13 for the reasoning:

- **Backups.** A paid Supabase tier includes automated backups. On a free tier,
  schedule your own periodic `pg_dump` — losing a client's form submissions is
  unrecoverable trust damage, not just an inconvenience.
- **Monitoring.** Wire up Sentry (env vars are in `.env.example`, currently
  optional/blank) plus a basic uptime check on the live domain. You need to know a
  site is down before the client calls you about it.
- **Upstream updates.** Pull framework/security fixes into a client's repo with the
  `git fetch upstream && git merge upstream/main` flow from step 1, on your own
  schedule — don't auto-merge blindly, review what's changing first.
- **Version tags.** Tag the master repo (e.g. `v1.1`) whenever you make a
  meaningful cross-client change, so you can tell at a glance which version each
  client is running behind.
- **Secrets.** `SUPABASE_SERVICE_ROLE_KEY` is server-only, forever — never
  `NEXT_PUBLIC_`, never in a Client Component, never in a screen-share. Only
  `.env.example` (names, no values) belongs in git.
- **Data retention.** Decide how long `form_submissions` rows are kept for this
  client and say so in their privacy policy page — don't leave it undefined.
