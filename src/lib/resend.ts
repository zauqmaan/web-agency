// SERVER-ONLY. RESEND_API_KEY is not NEXT_PUBLIC_ and must never reach a
// client bundle.
//
// Nothing here throws. A form submission is saved to the database first; the
// notification email is best-effort on top of that (ROADMAP §7). If Resend is
// down, misconfigured, or the API key is missing, the caller gets
// { success: false, error } and marks email_sent = false — the visitor still
// gets a successful submission and the business still has the record.
import 'server-only'
import { Resend } from 'resend'

/**
 * Resend client, built on demand so a missing RESEND_API_KEY surfaces at the
 * call site as a returned error rather than failing `next build`.
 * Returns null when unconfigured.
 */
function getResendClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) return null
  return new Resend(apiKey)
}

export interface NotificationEmailParams {
  /** Where the notification goes. Read this from the database, never from the
   *  client — a submitted address would let anyone redirect notifications. */
  to: string
  businessName: string
  /** e.g. 'Contact', 'Booking'. Used in the subject line and heading. */
  formType: string
  /** Submitted fields, in the order they should appear in the table. */
  fields: Record<string, string | number | null | undefined>
}

export interface SendEmailResult {
  success: boolean
  error?: string
}

/** Escapes text for interpolation into the HTML email body. Submitted field
 *  values are attacker-controlled — an unescaped `<script>` or broken tag would
 *  otherwise land in the business owner's inbox. */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/** Turns a field key into a readable label: `phone_number` → `Phone number`. */
function humanizeKey(key: string): string {
  const spaced = key.replace(/[_-]+/g, ' ').trim()
  return spaced.charAt(0).toUpperCase() + spaced.slice(1)
}

/** Drops empty values so the table shows only what was actually filled in. */
function presentFields(
  fields: NotificationEmailParams['fields']
): Array<[string, string]> {
  return Object.entries(fields)
    .filter(([, value]) => value !== null && value !== undefined && String(value).trim() !== '')
    .map(([key, value]) => [key, String(value)])
}

function renderFieldsTable(fields: NotificationEmailParams['fields']): string {
  const rows = presentFields(fields)
    .map(([key, value]) => {
      const label = escapeHtml(humanizeKey(key))
      // Preserve line breaks from textarea fields.
      const rendered = escapeHtml(value).replace(/\r?\n/g, '<br />')
      return `
        <tr>
          <th align="left" style="padding:12px 16px;border-bottom:1px solid #e5e7eb;background:#f9fafb;font-weight:600;color:#374151;font-size:14px;vertical-align:top;width:35%;">${label}</th>
          <td style="padding:12px 16px;border-bottom:1px solid #e5e7eb;color:#111827;font-size:14px;vertical-align:top;">${rendered}</td>
        </tr>`
    })
    .join('')

  if (!rows) {
    return `<p style="margin:0;color:#6b7280;font-size:14px;">No fields were submitted.</p>`
  }

  return `
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;border:1px solid #e5e7eb;border-radius:6px;overflow:hidden;">
      <tbody>${rows}
      </tbody>
    </table>`
}

/** Plain-text fallback, for clients that do not render HTML and for
 *  deliverability — HTML-only mail scores worse with spam filters. */
function renderFieldsText(fields: NotificationEmailParams['fields']): string {
  const lines = presentFields(fields).map(([key, value]) => `${humanizeKey(key)}: ${value}`)
  return lines.length > 0 ? lines.join('\n') : 'No fields were submitted.'
}

function renderEmailHtml({ businessName, formType, fields }: NotificationEmailParams): string {
  const heading = escapeHtml(`New ${formType.toLowerCase()} submission`)
  const name = escapeHtml(businessName)

  return `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:8px;overflow:hidden;">
      <tr>
        <td style="padding:24px 24px 8px;">
          <p style="margin:0 0 4px;color:#6b7280;font-size:13px;letter-spacing:0.03em;text-transform:uppercase;">${name}</p>
          <h1 style="margin:0;color:#111827;font-size:20px;font-weight:600;">${heading}</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 24px 24px;">
          ${renderFieldsTable(fields)}
        </td>
      </tr>
      <tr>
        <td style="padding:0 24px 24px;">
          <p style="margin:0;color:#9ca3af;font-size:12px;">
            Sent automatically from your website.
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`
}

/**
 * Sends a form-notification email. Never throws — the caller decides what a
 * failure means, and for a public form it must mean "record it, carry on".
 */
export async function sendNotificationEmail(
  params: NotificationEmailParams
): Promise<SendEmailResult> {
  const from = process.env.RESEND_FROM_EMAIL

  if (!from) {
    return {
      success: false,
      error: 'RESEND_FROM_EMAIL is not set. It must be an address on a domain verified in Resend.',
    }
  }

  const resend = getResendClient()
  if (!resend) {
    return { success: false, error: 'RESEND_API_KEY is not set.' }
  }

  try {
    const { error } = await resend.emails.send({
      from,
      to: params.to,
      subject: `New ${params.formType.toLowerCase()} submission — ${params.businessName}`,
      html: renderEmailHtml(params),
      text: renderFieldsText(params.fields),
    })

    if (error) {
      return { success: false, error: error.message }
    }

    return { success: true }
  } catch (cause) {
    // Network failure, DNS, timeout — anything the SDK did not turn into a
    // structured error.
    return {
      success: false,
      error: cause instanceof Error ? cause.message : 'Unknown error sending email.',
    }
  }
}
