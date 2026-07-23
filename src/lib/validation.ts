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

function optionalUrl(max: number) {
  return z
    .string()
    .trim()
    .max(max)
    .refine((v) => v === '' || z.url().safeParse(v).success, 'Please enter a valid URL.')
}

/** Absolute URL, or a root-relative path (a single leading slash) — the shape
 *  every image field can legitimately hold: an uploaded Supabase Storage URL,
 *  or one of the bundled /images/placeholders/* seed images. z.url() alone
 *  rejects the latter (it requires a scheme), which is exactly why editing a
 *  seeded service or the seeded logo without replacing the image used to fail
 *  validation silently. Distinct from optionalUrl(), which social links use
 *  and which should stay absolute-only — a "/somepath" is never a real
 *  Facebook/Instagram/etc. URL. */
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

/** open/close stay plain strings here ('' when empty — what a native
 *  <input type="time"> emits) rather than transforming to the WorkingHours
 *  row's `string | null`: a schema-level .transform() makes zodResolver's
 *  input and output types diverge, which useForm's single type parameter
 *  can't express. The '' -> null conversion happens in updateBusinessDetails
 *  instead, right before the DB write. */
const workingHourSchema = z
  .object({
    day: z.enum(WORKING_DAYS),
    open: z.string().trim(),
    close: z.string().trim(),
    closed: z.boolean(),
  })
  .refine((hours) => hours.closed || (TIME_RE.test(hours.open) && TIME_RE.test(hours.close)), {
    message: 'Set both an opening and closing time, or mark the day closed.',
    path: ['open'],
  })

export const businessDetailsSchema = z.object({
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
  timezone: z
    .string()
    .trim()
    .min(1, 'Please choose a timezone.')
    .refine(
      (v) => IANA_TIMEZONES.length === 0 || IANA_TIMEZONES.includes(v),
      'Please choose a valid timezone.'
    ),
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

export const businessSettingsSchema = z.object({
  logo_url: optionalImagePath(1000),
  favicon_url: optionalImagePath(1000),
  primary_color: optionalHexColor(),
  secondary_color: optionalHexColor(),
  accent_color: optionalHexColor(),
  background_color: optionalHexColor(),
  text_color: optionalHexColor(),
  facebook_url: optionalUrl(300),
  instagram_url: optionalUrl(300),
  twitter_url: optionalUrl(300),
  linkedin_url: optionalUrl(300),
  youtube_url: optionalUrl(300),
  tiktok_url: optionalUrl(300),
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

export const serviceSchema = z.object({
  title: z.string().trim().min(1, 'Title is required.').max(200),
  slug: z
    .string()
    .trim()
    .min(1, 'Slug is required.')
    .max(200)
    .regex(SLUG_RE, 'Use lowercase letters, numbers and hyphens only.'),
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
