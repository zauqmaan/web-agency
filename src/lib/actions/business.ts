'use server'

// /dashboard/business mutation. Same conventions as forms.ts and auth.ts:
// typed result, server-side Zod re-validation, try/catch that never throws to
// the client, and an explicit auth.getUser() check even though RLS ("auth all
// business") already gates the write — CLAUDE.md §4, every action re-checks
// auth rather than trusting one layer.
import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { buildBusinessDetailsSchema, normalizeTimeString, toFieldErrors } from '@/lib/validation'

export interface BusinessDetailsResult {
  success: boolean
  error?: string
  fieldErrors?: Record<string, string>
}

export async function updateBusinessDetails(
  input: Record<string, unknown>
): Promise<BusinessDetailsResult> {
  try {
    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return { success: false, error: 'You must be signed in.' }
    }

    // Fetched before validating: the schema needs the row's current timezone
    // to grandfather it in if it isn't a valid IANA name (see validation.ts).
    const { data: business } = await supabase
      .from('business')
      .select('id, timezone')
      .limit(1)
      .maybeSingle<{ id: string; timezone: string | null }>()
    if (!business) {
      return { success: false, error: 'No business record found.' }
    }

    const schema = buildBusinessDetailsSchema(business.timezone ?? undefined)
    const parsed = schema.safeParse(input)
    if (!parsed.success) {
      return { success: false, fieldErrors: toFieldErrors(parsed.error) }
    }
    const values = parsed.data

    const { error } = await supabase
      .from('business')
      .update({
        name: values.name,
        tagline: values.tagline || null,
        description: values.description || null,
        phone: values.phone || null,
        whatsapp: values.whatsapp || null,
        email: values.email || null,
        address: values.address || null,
        city: values.city || null,
        state: values.state || null,
        zip: values.zip || null,
        country: values.country || null,
        timezone: values.timezone,
        google_maps_embed: values.google_maps_embed || null,
        notification_email: values.notification_email || null,
        working_hours: values.working_hours.map((hours) => ({
          day: hours.day,
          closed: hours.closed,
          open: hours.closed ? null : normalizeTimeString(hours.open),
          close: hours.closed ? null : normalizeTimeString(hours.close),
        })),
      })
      .eq('id', business.id)

    if (error) {
      console.error('[updateBusinessDetails] update failed:', error.message)
      return { success: false, error: 'Something went wrong. Please try again.' }
    }

    // Dashboard edits must reach the public site immediately, without a
    // rebuild (CLAUDE.md §4) — the whole layout, since Header/Footer/JSON-LD
    // all read from `business` too.
    revalidatePath('/', 'layout')

    return { success: true }
  } catch (err) {
    console.error('[updateBusinessDetails] unexpected error:', err)
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}
