# New Client Intake Form

Everything to collect from a client before any building, provisioning, or design
work starts. Budget roughly 45 minutes for this conversation (`ROADMAP.md` §12) and
get it all in one pass — collecting details piecemeal over WhatsApp after the fact
is how launches slip.

**Before this call:** the client should already have a signed agreement covering
scope, revision limits, payment schedule, who owns what, hosting terms, and what
"support" includes. Don't run intake without one.

---

## 1. Agreement & logistics

- [ ] Signed agreement on file
- [ ] Payment schedule agreed (deposit received?)
- [ ] Target launch date
- [ ] Primary point of contact — name, email, phone, preferred contact method
- [ ] Who has authority to approve the finished site before launch?

---

## 2. Template selection

Show the client the available templates and pick one:

- [ ] **Restaurant** — restaurants, cafes, food businesses
- [ ] **Salon** — hair/beauty salons, spas
- [ ] **Clinic** — medical/dental/health practices
- [ ] **Law Firm** — legal practices
- [ ] **Construction** — contractors, trades, home services

(Only these five are currently built. If the client's business doesn't fit any of
them well, flag that to whoever's building the site before promising a timeline —
a new template is a bigger job than a customization.)

- [ ] Competitor or inspiration sites the client likes (get 2–3 URLs — this tells
      you more about their taste than a color-preference question alone will)

---

## 3. Business basics

- [ ] Legal / trading business name
- [ ] Tagline or slogan (if they have one — don't force it if not)
- [ ] Short description (1–2 sentences, "what we do")
- [ ] Longer "About" description/story, if they have one written, or notes to
      write it from
- [ ] Phone number
- [ ] WhatsApp number (if different / if they use WhatsApp for business)
- [ ] Public-facing email address
- [ ] **Notification email** — where should contact/booking form submissions be
      sent? (This is often different from the public email — confirm it's an inbox
      someone actually checks.)

---

## 4. Location & hours

- [ ] Street address
- [ ] City / state or region / ZIP or postal code / country
- [ ] Timezone (needed for booking forms to make sense)
- [ ] Opening hours for each day of the week (open/close time, or mark closed) —
      get all 7 days even if some are "closed"
- [ ] Google Maps link for the business (from Google Maps → Share → either "Embed
      a map" or a plain share link both work)
- [ ] Do they serve multiple locations? (This template system is built for one
      business/one location — flag multi-location clients as a scope question
      before proceeding.)

---

## 5. Services / offerings

For each service, treatment, menu item, or practice area (get this as a full list,
not a sample — it's tedious to chase one-by-one afterward):

- [ ] Title
- [ ] Price (or price range/text like "from $50")
- [ ] Duration (if relevant — appointments, treatments, bookings)
- [ ] Short description
- [ ] Longer description (optional, for a dedicated detail page)
- [ ] Category/grouping (e.g. menu section, practice area, treatment type)
- [ ] Which ones (if any) should be marked "Featured"?
- [ ] A photo for each, or confirm they'll send photos separately (see §8)

---

## 6. Team

For each team member to feature:

- [ ] Name
- [ ] Role / title
- [ ] Short bio
- [ ] Photo
- [ ] Email / LinkedIn (optional)

---

## 7. Testimonials

- [ ] Do they have existing reviews/testimonials to use? (Get the text, the
      customer's name, and — if relevant — which service it was about.) Real
      testimonials with permission to publish, not invented ones.
- [ ] Star rating for each, if not obviously 5 stars across the board
- [ ] Photo of the customer, if available and they're comfortable including it

---

## 8. Photos & logo

- [ ] Logo file (highest resolution available — vector/SVG is ideal, PNG with a
      transparent background is the fallback)
- [ ] Favicon, if they have a specific one in mind (otherwise the logo gets reused)
- [ ] Hero/banner photo for the homepage
- [ ] Gallery photos — as many as they want to feature, with a note on what's in
      each one (you'll need this for alt text anyway)
- [ ] Before/after photo pairs, if relevant to their business
- [ ] **Confirm licensing**: are all supplied photos either owned by the client, or
      properly licensed stock (Unsplash/Pexels with attribution honored)? Never
      use a client-supplied photo without confirming they have the right to use it.
- [ ] If they don't have professional photos yet — flag this now, not at launch.
      Stock placeholders can hold a spot temporarily but should be swapped for real
      photos before this counts as "done."

---

## 9. Brand & design preferences

- [ ] Primary brand color (hex code if they have brand guidelines, otherwise a
      description — "deep forest green", a Pantone reference, a competitor's site
      to match)
- [ ] Secondary / accent colors, if they have a defined palette
- [ ] Do they have existing brand guidelines (a PDF, a style guide)? Get it now —
      it prevents rework later.
- [ ] Any colors or styles they explicitly dislike or want to avoid

---

## 10. Forms & booking

- [ ] Does this business need a booking form (reservations, appointments), or just
      a contact form?
- [ ] What information should the booking form collect beyond the basics (name,
      email, phone, date, time)? — e.g. party size for a restaurant, service
      selection for a salon, vehicle details for a workshop.
- [ ] Any specific confirmation message they want shown after someone submits a
      form?

---

## 11. Social media

Collect the full URL for each one that applies — leave the rest blank, don't guess:

- [ ] Facebook
- [ ] Instagram
- [ ] Twitter / X
- [ ] LinkedIn
- [ ] YouTube
- [ ] TikTok

---

## 12. Domain & hosting

- [ ] Do they already own a domain? If yes, get the exact domain name and confirm
      who has access to its DNS settings (the client, their IT person, or a
      registrar login you'll need).
- [ ] If they don't own one yet — is registering it part of your scope, or theirs?
- [ ] Any existing website or hosting to migrate away from / redirect from?
- [ ] Any existing business email hosted on this domain that must keep working
      when DNS changes are made (a real risk — changing DNS carelessly can break a
      client's email)

---

## 13. Search & analytics

- [ ] Do they already have a Google Search Console property for this domain? If
      not, you'll set one up at launch.
- [ ] Do they already have a Google Analytics account/property? If not, ask
      whether they want one set up.
- [ ] Any specific keywords or phrases they want the site to rank for (useful
      context for writing SEO titles/descriptions, even though it's not a
      guarantee of ranking)

---

## 14. Legal & compliance

- [ ] Any specific privacy-policy requirements for their industry or region (e.g.
      health data, GDPR if serving EU customers)
- [ ] How long should form submission data be retained? (This gets stated in the
      privacy policy — don't leave it undefined, see `ROADMAP.md` §13.)
- [ ] Any existing terms of service or privacy policy text they want reused rather
      than drafted fresh?

---

## 15. Ongoing relationship

- [ ] Who updates the site content going forward — the client themselves (they'll
      get `docs/CLIENT-GUIDE.md`), or is content-editing part of your ongoing
      service?
- [ ] Confirm they understand the support boundary: content edits are
      self-service through the dashboard, design/structural changes are paid work
      (this should already be in the signed agreement — this is just making sure
      they actually understood it, not re-negotiating it)
- [ ] Preferred channel and expected response time for support requests

---

Once every applicable box above is checked, proceed to `docs/NEW-CLIENT-SETUP.md`.
