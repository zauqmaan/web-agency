'use server'

// Public form submission pipeline. Reachable by a direct POST, so every defence
// lives here on the server — client validation is UX only (CLAUDE.md §4).
//
// Ordering guarantee (ROADMAP §7 #7): the submission is saved to the database
// *first*; the notification email is best-effort on top. An email outage marks
// email_sent = false and is surfaced in the dashboard — it never fails the
// submission or loses the record.
import { headers } from 'next/headers'
import { getActiveTemplate } from '@/templates'
import { createAdminClient } from '@/lib/supabase/admin'
import { sendNotificationEmail } from '@/lib/resend'
import { checkRateLimit, hashIp } from '@/lib/rate-limit'
import {
  HONEYPOT_FIELD,
  TIMESTAMP_FIELD,
  MIN_FILL_MS,
  buildContactSchema,
  buildBookingSchema,
  toFieldErrors,
} from '@/lib/validation'

export type FormType = 'contact' | 'booking'

export interface SubmitFormResult {
  success: boolean
  /** A general, user-safe message (rate limit, unexpected failure). */
  error?: string
  /** Per-field validation messages, keyed by field name. */
  fieldErrors?: Record<string, string>
}

/** Minimal shape of the notification-email fields sendNotificationEmail wants. */
type EmailFields = Record<string, string | number | null | undefined>

/** First hop in an `x-forwarded-for` chain is the client; fall back gracefully. */
async function getClientIp(): Promise<string> {
  const h = await headers()
  const forwarded = h.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0].trim()
  return h.get('x-real-ip')?.trim() || 'unknown'
}

/** Strip the two anti-spam meta fields; everything else is candidate content. */
function stripMeta(formData: Record<string, unknown>): Record<string, unknown> {
  const { [HONEYPOT_FIELD]: _hp, [TIMESTAMP_FIELD]: _ts, ...rest } = formData
  void _hp
  void _ts
  return rest
}

/** True when the honeypot was filled or the form was completed too fast — either
 *  signals a bot. A missing/NaN timestamp counts as too-fast (bots rarely stamp it). */
function looksLikeSpam(formData: Record<string, unknown>): boolean {
  const honeypot = formData[HONEYPOT_FIELD]
  if (typeof honeypot === 'string' && honeypot.trim() !== '') return true

  const raw = formData[TIMESTAMP_FIELD]
  const startedAt = typeof raw === 'number' ? raw : Number(raw)
  if (!Number.isFinite(startedAt)) return true
  return Date.now() - startedAt < MIN_FILL_MS
}

/**
 * Validate, persist, and (for genuine submissions) notify.
 *
 * @param formType which form — selects the schema and the stored form_type.
 * @param formData the raw submitted fields, including the honeypot and timestamp
 *                 meta fields. Never trusted; the notification address in
 *                 particular is read from the database, never from here.
 */
export async function submitForm(
  formType: FormType,
  formData: Record<string, unknown>
): Promise<SubmitFormResult> {
  try {
    // 1. Rate limit on a hashed IP. A soft failure — nothing is saved.
    const ip = await getClientIp()
    if (!checkRateLimit(ip).allowed) {
      return { success: false, error: 'Too many submissions. Please try again later.' }
    }

    const template = getActiveTemplate()
    const supabase = createAdminClient()

    // 2. The notification address and business_id come only from the database.
    const { data: business } = await supabase
      .from('business')
      .select('id, name, notification_email')
      .limit(1)
      .maybeSingle<{ id: string; name: string | null; notification_email: string | null }>()

    const businessId = business?.id ?? null
    const content = stripMeta(formData)
    // Salted SHA-256 of the IP — never the raw address. Null when IP_HASH_SALT
    // is unset (same condition under which the limiter fails open). Stored for
    // audit and as the key a future DB-backed rate limit would group on.
    const ipHash = hashIp(ip)

    // 3. Spam path: save flagged, send no email, and report success anyway so a
    //    bot learns nothing about detection.
    if (looksLikeSpam(formData)) {
      await supabase.from('form_submissions').insert({
        business_id: businessId,
        form_type: formType,
        data: content,
        is_spam: true,
        email_sent: false,
        ip_hash: ipHash,
      })
      return { success: true }
    }

    // 4. Server-side Zod validation, built from the template's field list.
    const schema = formType === 'contact'
      ? buildContactSchema(template)
      : buildBookingSchema(template)
    const parsed = schema.safeParse(content)
    if (!parsed.success) {
      return { success: false, fieldErrors: toFieldErrors(parsed.error) }
    }
    const validated = parsed.data as EmailFields

    // 5. Save first — the record must survive any email failure.
    const { data: inserted, error: insertError } = await supabase
      .from('form_submissions')
      .insert({
        business_id: businessId,
        form_type: formType,
        data: validated,
        is_spam: false,
        email_sent: false,
        ip_hash: ipHash,
      })
      .select('id')
      .single<{ id: string }>()

    if (insertError || !inserted) {
      console.error('[submitForm] insert failed:', insertError?.message)
      return { success: false, error: 'Something went wrong. Please try again.' }
    }

    // 6. Best-effort notification. Skip cleanly when no address is configured.
    let emailSent = false
    if (business?.notification_email) {
      const result = await sendNotificationEmail({
        to: business.notification_email,
        businessName: business.name ?? 'Website',
        formType: formType === 'booking' ? 'Booking' : 'Contact',
        fields: validated,
      })
      emailSent = result.success
      if (!result.success) {
        console.error('[submitForm] email failed:', result.error)
      }
    } else {
      console.warn('[submitForm] no notification_email set — skipping email.')
    }

    // 7. Record whether the email went out. A failure here is non-fatal.
    if (emailSent) {
      const { error: updateError } = await supabase
        .from('form_submissions')
        .update({ email_sent: true })
        .eq('id', inserted.id)
      if (updateError) {
        console.error('[submitForm] email_sent update failed:', updateError.message)
      }
    }

    return { success: true }
  } catch (err) {
    // The submission must never throw to the visitor. Log and report a soft error.
    console.error('[submitForm] unexpected error:', err)
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}
