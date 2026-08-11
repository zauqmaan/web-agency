// Shared Zod schemas for the public contact and booking forms.
//
// Server-side validation is mandatory; client-side validation is UX only and is
// trivially bypassed by a direct POST to the Server Action (CLAUDE.md §4).
//
// Schemas are built *dynamically* from a template's field list
// (template.forms.contact.fields / .booking.fields) so a template that asks for
// a different set of fields — or a brand-new field — needs no change here.
//
// Written against Zod v4 (z.email(), z.flattenError(), .pipe()).
import { z } from 'zod'
import { isValidHexColor } from '@/lib/colors'
import { validateRichContent } from '@/lib/richtext'
import type { TemplateConfig } from '@/types/template'

/**
 * Anti-spam contract shared between the client form and the submitForm action.
 *
 * The client form renders HONEYPOT_FIELD as a visually hidden input (real users
 * never fill it) and stamps TIMESTAMP_FIELD with Date.now() when the form
 * mounts. The action reads both back. Neither is a content field, so neither
 * appears in any schema below — a parse() therefore strips them and they never
 * reach the stored `data` JSONB.
 */
export const HONEYPOT_FIELD = 'company_website'
export const TIMESTAMP_FIELD = 'form_rendered_at'

/** A submission completed faster than this (ms) is treated as a bot. */
export const MIN_FILL_MS = 3000

/** HTML `<input type="date">` emits `YYYY-MM-DD`; `<input type="time">` emits
 *  `HH:MM`. Matching those exactly is more predictable than z.iso.* across
 *  browsers that omit seconds. */
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/

/** Optional free-text field: the key may be absent, and an empty string is fine. */
function optionalText(max: number) {
  return z.string().trim().max(max).optional()
}

/**
 * One Zod schema per known field name. Requiredness and limits live here so
 * buildSchema() stays a lookup. A field not in this registry falls back to an
 * optional short-text field, so an unfamiliar template field degrades to
 * "accept and store" rather than throwing.
 */
const fieldSchemas: Record<string, z.ZodTypeAny> = {
  name: z.string().trim().min(1, 'Please enter your name.').max(100),
  // trim first, then validate the trimmed value as an email.
  email: z.string().trim().pipe(z.email('Please enter a valid email address.').max(200)),
  phone: optionalText(40),
  message: z.string().trim().min(1, 'Please enter a message.').max(2000),
  notes: optionalText(2000),
  date: z.string().trim().regex(DATE_RE, 'Please choose a valid date.'),
  time: z.string().trim().regex(TIME_RE, 'Please choose a valid time.'),
  guests: z.coerce
    .number({ message: 'Please enter a number of guests.' })
    .int()
    .min(1, 'At least one guest.')
    .max(50, 'For larger parties, please call us.'),
}

const FALLBACK_FIELD = optionalText(2000)

/** Build an object schema for exactly the fields a form declares. Unknown keys
 *  are stripped by Zod's default object behaviour. */
export function buildSchema(fields: string[]) {
  const shape: Record<string, z.ZodTypeAny> = {}
  for (const field of fields) {
    shape[field] = fieldSchemas[field] ?? FALLBACK_FIELD
  }
  return z.object(shape)
}

export function buildContactSchema(template: TemplateConfig) {
  return buildSchema(template.forms.contact.fields)
}

export function buildBookingSchema(template: TemplateConfig) {
  return buildSchema(template.forms.booking.fields)
}

/** Turn a ZodError into `{ 'dotted.path': firstMessage }`, keyed by
 *  issue.path.join('.') rather than z.flattenError() — flattenError only
 *  captures depth-1 keys, so a nested error (e.g. working_hours.2.open) would
 *  otherwise disappear instead of landing on the field it's about. A flat
 *  schema (contact/booking/login) still gets a single-segment path, so this
 *  is a superset of the old behaviour, not a change for existing callers. */
export function toFieldErrors(error: z.ZodError): Record<string, string> {
  const result: Record<string, string> = {}
  for (const issue of error.issues) {
    const path = issue.path.join('.')
    if (path && !(path in result)) result[path] = issue.message
  }
  return result
}

/** Dashboard login. Standalone — unrelated to the template field registry above. */
export const loginSchema = z.object({
  email: z.string().trim().pipe(z.email('Please enter a valid email address.')),
  password: z.string().min(1, 'Please enter your password.'),
})

/* ── Dashboard: business details & settings ──────────────────────────────
 * Both edit the same single `business` row (CLAUDE.md §1: one row per
 * deployment), just different column subsets — split across two forms
 * because that's how /dashboard/business and /dashboard/settings are split. */

/** Optional field that must still be a valid email when it isn't empty —
 *  distinct from the public forms' `email`, which is always required. */
function optionalEmailField(max: number) {
  return z
    .string()
    .trim()
    .max(max)
    .refine((v) => v === '' || z.email().safeParse(v).success, 'Please enter a valid email address.')
}

/** A bare domain, optionally followed by a path — "instagram.com/handle",
 *  "www.linkedin.com/in/name", "x.com". No scheme required. This is exactly
 *  the shape most people type into a "social link" field by hand, and is
 *  deliberately distinguished from a full URL by requiring at least one dot
 *  in the leading segment, so plain nonsense ("not a url") still fails. */
const BARE_DOMAIN_RE = /^[a-z0-9-]+(?:\.[a-z0-9-]+)+(?:\/\S*)?$/i

/** Absolute URL, or a bare domain/handle a real person would actually type
 *  into a social-link field without thinking to add "https://" first
 *  ("instagram.com/handle"). z.url() alone rejects the latter (it requires a
 *  scheme) — the same failure shape as the image-path bug, just for social
 *  links instead of images. normalizeSocialUrl() below adds the missing
 *  scheme right before the DB write, so the stored value is always a real URL
 *  even though the form accepted the shorter, scheme-less one. */
function isUrlLike(v: string): boolean {
  return v === '' || z.url().safeParse(v).success || BARE_DOMAIN_RE.test(v)
}

function optionalSocialUrl(max: number) {
  return z
    .string()
    .trim()
    .max(max)
    .refine(isUrlLike, 'Please enter a valid URL, e.g. facebook.com/yourpage.')
}

/** The same absolute-or-bare-domain rule as optionalSocialUrl, worded for a
 *  link that isn't a social profile (a project's live URL). Shares isUrlLike
 *  so the two can't drift apart on what counts as a URL — only the example in
 *  the message differs, and a social example on a "Project URL" field reads
 *  like the wrong field. normalizeSocialUrl() adds the scheme on write for
 *  this one too, despite its name. */
function optionalLinkUrl(max: number) {
  return z
    .string()
    .trim()
    .max(max)
    .refine(isUrlLike, 'Please enter a valid URL, e.g. example.com/our-work.')
}

/** "instagram.com/handle" -> "https://instagram.com/handle". Already-absolute
 *  URLs and the empty string pass through unchanged. Only meaningful after
 *  optionalSocialUrl() has already validated the value — this does not
 *  itself validate anything. */
export function normalizeSocialUrl(value: string): string {
  const trimmed = value.trim()
  if (trimmed === '' || z.url().safeParse(trimmed).success) return trimmed
  return `https://${trimmed}`
}

/** Absolute URL, or a root-relative path (a single leading slash) — the shape
 *  every image field can legitimately hold: an uploaded Supabase Storage URL,
 *  or one of the bundled /images/placeholders/* seed images. z.url() alone
 *  rejects the latter (it requires a scheme), which is exactly why editing a
 *  seeded service or the seeded logo without replacing the image used to fail
 *  validation silently. Distinct from optionalSocialUrl(), whose bare-domain
 *  allowance is specific to social links — a "/somepath" is never a real
 *  Facebook/Instagram/etc. URL, so it stays out of this one. */
function optionalImagePath(max: number) {
  return z
    .string()
    .trim()
    .max(max)
    .refine((v) => {
      if (v === '') return true
      if (v.startsWith('/') && !v.startsWith('//')) return true
      return z.url().safeParse(v).success
    }, 'Please enter a valid image URL.')
}

/** Same shape as optionalImagePath, but the image is mandatory — for rows
 *  (gallery items, before/after pairs) that cannot exist without one. */
function requiredImagePath(max: number) {
  return z
    .string()
    .trim()
    .min(1, 'An image is required.')
    .max(max)
    .refine(
      (v) => (v.startsWith('/') && !v.startsWith('//')) || z.url().safeParse(v).success,
      'Please enter a valid image URL.'
    )
}

function optionalHexColor() {
  return z
    .string()
    .trim()
    .refine((v) => v === '' || isValidHexColor(v), 'Enter a valid hex colour, e.g. #1D4ED8.')
}

/** Real IANA zone names where the runtime supports listing them; an empty
 *  array (very old runtimes only) makes the refine below a no-op rather than
 *  rejecting every timezone. */
export const IANA_TIMEZONES: string[] =
  typeof Intl.supportedValuesOf === 'function' ? Intl.supportedValuesOf('timeZone') : []

export const WORKING_DAYS = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
] as const
export type WorkingDay = (typeof WORKING_DAYS)[number]

/** working_hours is a JSONB blob with no format enforcement at the DB level,
 *  so a legacy or hand-edited row can hold "9:00" (single-digit hour) or
 *  "17:00:00" (with seconds) instead of the strict HH:MM a native
 *  <input type="time"> emits. Deliberately more permissive than the public
 *  booking form's TIME_RE — that one guards a native input's exact output,
 *  this one guards data this dashboard doesn't fully control the shape of.
 *  normalizeTimeString() below collapses whatever passes back to HH:MM right
 *  before the DB write, so the stored shape stays canonical either way. */
const WORKING_HOURS_TIME_RE = /^(?:[01]?\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/

/** "9:00" -> "09:00", "17:00:00" -> "17:00". Returns the input unchanged if it
 *  doesn't match WORKING_HOURS_TIME_RE — callers only run this after that
 *  regex has already validated the value, so this should never happen, but a
 *  best-effort passthrough beats a thrown error over a display quirk. */
export function normalizeTimeString(value: string): string {
  const match = value.match(/^(\d{1,2}):(\d{2})(?::\d{2})?$/)
  if (!match) return value
  return `${match[1].padStart(2, '0')}:${match[2]}`
}

/** open/close stay plain strings here ('' when empty — what a native
 *  <input type="time"> emits) rather than transforming to the WorkingHours
 *  row's `string | null`: a schema-level .transform() makes zodResolver's
 *  input and output types diverge, which useForm's single type parameter
 *  can't express. The '' -> null conversion (and the time normalization)
 *  happens in updateBusinessDetails instead, right before the DB write. */
const workingHourSchema = z
  .object({
    day: z.enum(WORKING_DAYS),
    open: z.string().trim(),
    close: z.string().trim(),
    closed: z.boolean(),
  })
  .refine(
    (hours) =>
      hours.closed ||
      (WORKING_HOURS_TIME_RE.test(hours.open) && WORKING_HOURS_TIME_RE.test(hours.close)),
    {
      message: 'Set both an opening and closing time, or mark the day closed.',
      path: ['open'],
    }
  )

/**
 * business.timezone has no CHECK/enum at the DB level, so a row created
 * before this dropdown existed — or edited directly in Supabase — can hold a
 * non-IANA string ("EST", "GMT-5", ""). Grandfathering in exactly the value
 * the row already had means that string never blocks saving unrelated fields
 * (phone, address, ...); it only gets re-validated strictly the moment
 * someone actually picks a *different* timezone from the (IANA-only) select.
 * currentTimezone is omitted for contexts with no existing row to compare
 * against, in which case every value is validated normally.
 */
function buildTimezoneField(currentTimezone?: string) {
  return z
    .string()
    .trim()
    .min(1, 'Please choose a timezone.')
    .refine(
      (v) => v === currentTimezone || IANA_TIMEZONES.length === 0 || IANA_TIMEZONES.includes(v),
      'Please choose a valid timezone.'
    )
}

export function buildBusinessDetailsSchema(currentTimezone?: string) {
  return z.object({
    name: z.string().trim().min(1, 'Business name is required.').max(200),
    tagline: optionalText(200),
    description: optionalText(4000),
    phone: optionalText(40),
    whatsapp: optionalText(40),
    email: optionalEmailField(200),
    address: optionalText(200),
    city: optionalText(100),
    state: optionalText(100),
    zip: optionalText(20),
    country: optionalText(100),
    timezone: buildTimezoneField(currentTimezone),
    google_maps_embed: optionalText(4000),
    notification_email: optionalEmailField(200),
    working_hours: z
      .array(workingHourSchema)
      .length(7, 'All seven days are required.')
      .refine(
        (rows) => WORKING_DAYS.every((day, i) => rows[i]?.day === day),
        'Days must be in order, Monday through Sunday.'
      ),
  })
}

/** Shape reference for callers that only need the type, not a grandfathered
 *  instance (e.g. z.infer). Runtime validation should go through
 *  buildBusinessDetailsSchema() so an existing row's timezone is respected. */
export const businessDetailsSchema = buildBusinessDetailsSchema()

export const businessSettingsSchema = z.object({
  logo_url: optionalImagePath(1000),
  favicon_url: optionalImagePath(1000),
  primary_color: optionalHexColor(),
  secondary_color: optionalHexColor(),
  accent_color: optionalHexColor(),
  background_color: optionalHexColor(),
  text_color: optionalHexColor(),
  facebook_url: optionalSocialUrl(300),
  instagram_url: optionalSocialUrl(300),
  twitter_url: optionalSocialUrl(300),
  linkedin_url: optionalSocialUrl(300),
  youtube_url: optionalSocialUrl(300),
  tiktok_url: optionalSocialUrl(300),
})

/* ── Dashboard: services ──────────────────────────────────────────────── */

/** Kept as plain text in the form, like working_hours' open/close above —
 *  the '' -> null / Number() conversion happens in the Server Action, right
 *  before the DB write, so zodResolver's input and output types don't diverge. */
function optionalNumericText(max = 20) {
  return z
    .string()
    .trim()
    .max(max)
    .refine(
      (v) => v === '' || (!Number.isNaN(Number(v)) && Number(v) >= 0),
      'Enter a valid non-negative number.'
    )
}

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

/**
 * Grandfathers in the service's existing slug, the same way
 * buildBusinessDetailsSchema() grandfathers in an existing timezone: a slug
 * created before this exact format was enforced (hand-entered, imported, an
 * earlier version of the auto-slug logic) must not block saving *unrelated*
 * edits to that service. The strict format still applies to any slug that's
 * actually new — a fresh create, or someone typing a different slug while
 * editing — since currentSlug only ever matches the untouched original.
 */
export function buildServiceSchema(currentSlug?: string) {
  return z.object({
    title: z.string().trim().min(1, 'Title is required.').max(200),
    slug: z
      .string()
      .trim()
      .min(1, 'Slug is required.')
      .max(200)
      .refine(
        (v) => v === currentSlug || SLUG_RE.test(v),
        'Use lowercase letters, numbers and hyphens only.'
      ),
    description: optionalText(500),
    long_description: optionalText(4000),
    price: optionalText(100),
    price_numeric: optionalNumericText(),
    duration: optionalText(100),
    category: optionalText(100),
    image_url: optionalImagePath(1000),
    featured: z.boolean(),
    is_published: z.boolean(),
  })
}

/** Shape reference for callers that only need the type (e.g. z.infer).
 *  Runtime validation should go through buildServiceSchema() so an existing
 *  service's slug is respected. */
export const serviceSchema = buildServiceSchema()

/* ── Dashboard: blog posts ────────────────────────────────────────────── */

/** Optional date-only field, matching what a native <input type="date">
 *  emits. Kept as a plain 'YYYY-MM-DD' string ('' when unset) rather than
 *  transforming to a Date — same reasoning as working_hours' open/close: a
 *  schema-level .transform() would make zodResolver's input and output types
 *  diverge. The '' -> null / ISO conversion happens in the Server Action. */
function optionalDateText() {
  return z
    .string()
    .trim()
    .refine((v) => v === '' || DATE_RE.test(v), 'Please enter a valid date.')
}

/**
 * Grandfathers in the post's existing slug, exactly as buildServiceSchema()
 * does — a slug that predates the strict format must not block saving
 * unrelated edits to that post. See that function's doc comment for the full
 * reasoning.
 *
 * content is markdown (see src/lib/markdown.ts) and gets a deliberately
 * generous cap: a blog post is long-form by nature, and CLAUDE.md §9 already
 * flags tight text limits as a real-content hazard.
 */
export function buildPostSchema(currentSlug?: string) {
  return z.object({
    title: z.string().trim().min(1, 'Title is required.').max(200),
    slug: z
      .string()
      .trim()
      .min(1, 'Slug is required.')
      .max(200)
      .refine(
        (v) => v === currentSlug || SLUG_RE.test(v),
        'Use lowercase letters, numbers and hyphens only.'
      ),
    excerpt: optionalText(500),
    // A serialized rich-text document, not free text — see lib/richtext.ts.
    // Not .trim()ed: this is JSON, and the validator handles the empty case.
    // Server Actions are reachable by direct POST (CLAUDE.md §4), so this is
    // the gate that stops an unknown node or a javascript: href being stored,
    // never the editor.
    content: z.string().superRefine((value, ctx) => {
      const result = validateRichContent(value)
      if (!result.ok) {
        ctx.addIssue({ code: 'custom', message: result.error ?? 'Content could not be read.' })
      }
    }),
    cover_image_url: optionalImagePath(1000),
    cover_image_alt: optionalText(300),
    category: optionalText(100),
    author_name: optionalText(200),
    is_published: z.boolean(),
    published_at: optionalDateText(),
    seo_title: optionalText(200),
    seo_description: optionalText(500),
  })
}

/** Shape reference for callers that only need the type (e.g. z.infer).
 *  Runtime validation should go through buildPostSchema() so an existing
 *  post's slug is respected. */
export const postSchema = buildPostSchema()

/* ── Dashboard: projects ──────────────────────────────────────────────── */

/**
 * Grandfathers in the project's existing slug, exactly as buildServiceSchema()
 * does — a slug that predates the strict format must not block saving
 * unrelated edits. See that function's doc comment for the full reasoning.
 *
 * The two array fields are capped rather than unbounded: they arrive from a
 * Server Action reachable by direct POST (CLAUDE.md §4), so "the form would
 * never send 10,000 images" is not a guarantee the server can rely on.
 */
export function buildProjectSchema(currentSlug?: string) {
  return z.object({
    title: z.string().trim().min(1, 'Name is required.').max(200),
    slug: z
      .string()
      .trim()
      .min(1, 'Slug is required.')
      .max(200)
      .refine(
        (v) => v === currentSlug || SLUG_RE.test(v),
        'Use lowercase letters, numbers and hyphens only.'
      ),
    category: optionalText(100),
    client_name: optionalText(200),
    location: optionalText(200),
    completed_on: optionalDateText(),
    description: optionalText(500),
    long_description: optionalText(4000),
    cover_image_url: optionalImagePath(1000),
    cover_image_alt: optionalText(300),
    images: z
      .array(
        z.object({
          url: requiredImagePath(1000),
          // Required, not optional: CLAUDE.md §6 wants real alt text on every
          // image, and an image added here without it would ship to the
          // public detail page unlabelled.
          alt: z.string().trim().min(1, 'Alt text is required.').max(300),
        })
      )
      .max(24, 'A project can have at most 24 images.'),
    // Ids into `services`. Format-checked only — a project referencing a
    // service that has since been deleted is not a validation failure, it is
    // an id the renderer drops (see the Project type).
    service_ids: z.array(z.uuid()).max(50),
    project_url: optionalLinkUrl(500),
    is_published: z.boolean(),
  })
}

/** Shape reference for callers that only need the type (e.g. z.infer).
 *  Runtime validation should go through buildProjectSchema() so an existing
 *  project's slug is respected. */
export const projectSchema = buildProjectSchema()

/* ── Dashboard: testimonials ──────────────────────────────────────────── */

export const testimonialSchema = z.object({
  name: z.string().trim().min(1, 'Name is required.').max(200),
  // The DB column is nullable (its CHECK constraint passes NULL through), so
  // a legacy/imported row can genuinely have no rating. 0 is the form's own
  // "unset" state — never a real rating — kept as a plain number rather than
  // null so the star input has a concrete value to render; converted back to
  // null right before the DB write, in updateTestimonial/createTestimonial.
  rating: z.number().int().min(0).max(5),
  text: z.string().trim().min(1, 'Testimonial text is required.').max(2000),
  image_url: optionalImagePath(1000),
  service: optionalText(200),
  featured: z.boolean(),
})

/* ── Dashboard: team ──────────────────────────────────────────────────── */

export const teamSchema = z.object({
  name: z.string().trim().min(1, 'Name is required.').max(200),
  role: optionalText(150),
  bio: optionalText(2000),
  image_url: optionalImagePath(1000),
  email: optionalEmailField(200),
  // Same six networks as the business settings form, validated the same way —
  // bare domains allowed, normalizeSocialUrl() adds the scheme on write.
  facebook_url: optionalSocialUrl(300),
  instagram_url: optionalSocialUrl(300),
  twitter_url: optionalSocialUrl(300),
  linkedin_url: optionalSocialUrl(300),
  youtube_url: optionalSocialUrl(300),
  tiktok_url: optionalSocialUrl(300),
})

/* ── Dashboard: gallery ─────────────────────────────────────────────────
 * Two schemas: one item at a time when editing an existing row, and a batch
 * of {image, alt} pairs sharing one category when uploading several at once
 * (CLAUDE.md's "handle empty data gracefully" cousin: a required field per
 * item, not one shared across a batch that may not fit every photo). */

export const galleryItemSchema = z.object({
  image_url: requiredImagePath(1000),
  alt_text: z.string().trim().min(1, 'Alt text is required.').max(300),
  category: optionalText(100),
})

export const galleryBatchSchema = z.object({
  category: optionalText(100),
  items: z
    .array(
      z.object({
        image_url: requiredImagePath(1000),
        alt_text: z.string().trim().min(1, 'Alt text is required.').max(300),
      })
    )
    .min(1, 'Add at least one image.'),
})

/* ── Dashboard: FAQs ────────────────────────────────────────────────────── */

export const faqSchema = z.object({
  question: z.string().trim().min(1, 'Question is required.').max(300),
  answer: z.string().trim().min(1, 'Answer is required.').max(4000),
})

/* ── Dashboard: before/afters ───────────────────────────────────────────── */

export const beforeAfterSchema = z.object({
  before_image_url: requiredImagePath(1000),
  after_image_url: requiredImagePath(1000),
  title: optionalText(200),
  description: optionalText(2000),
})

/* ── Dashboard: SEO ─────────────────────────────────────────────────────
 * Generous safety caps only — deliberately not the ~60/~160-char guidance
 * Google actually renders. Exceeding that guidance gets a colour-coded live
 * counter in the UI (see SeoForm.tsx), not a validation error: Google
 * truncates a long title in the SERP, it doesn't reject one, so blocking Save
 * over it would be stricter than the thing it's protecting against. */
export const seoSettingsSchema = z.object({
  home_title: optionalText(200),
  home_description: optionalText(500),
  // Comma-separated in the form; split to a string[] in the Server Action
  // right before the DB write, same '' -> null-shape-conversion pattern as
  // working_hours' open/close.
  home_keywords: optionalText(1000),
  about_title: optionalText(200),
  about_description: optionalText(500),
  services_title: optionalText(200),
  services_description: optionalText(500),
  contact_title: optionalText(200),
  contact_description: optionalText(500),
  og_image_url: optionalImagePath(1000),
  google_site_verification: optionalText(255),
  google_analytics_id: optionalText(50),
})
