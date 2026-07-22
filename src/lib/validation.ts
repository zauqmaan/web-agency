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

/** Flatten a ZodError into `{ field: firstMessage }` for the form to render. */
export function toFieldErrors(error: z.ZodError): Record<string, string> {
  const { fieldErrors } = z.flattenError(error)
  const result: Record<string, string> = {}
  for (const [field, messages] of Object.entries(fieldErrors)) {
    const list = messages as string[] | undefined
    if (list && list.length > 0) result[field] = list[0]
  }
  return result
}
