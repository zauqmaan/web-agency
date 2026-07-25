'use server'

// /dashboard/settings mutation (branding: logo, favicon, colours, socials).
// Same conventions as business.ts — see that file's header comment.
import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { businessSettingsSchema, normalizeSocialUrl, toFieldErrors } from '@/lib/validation'

export interface BusinessSettingsResult {
  success: boolean
  error?: string
  fieldErrors?: Record<string, string>
}

export async function updateBusinessSettings(
  input: Record<string, unknown>
): Promise<BusinessSettingsResult> {
  try {
    const parsed = businessSettingsSchema.safeParse(input)
    if (!parsed.success) {
      return { success: false, fieldErrors: toFieldErrors(parsed.error) }
    }
    const values = parsed.data

    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return { success: false, error: 'You must be signed in.' }
    }

    const { data: business } = await supabase
      .from('business')
      .select('id')
      .limit(1)
      .maybeSingle<{ id: string }>()
    if (!business) {
      return { success: false, error: 'No business record found.' }
    }

    const { error } = await supabase
      .from('business')
      .update({
        logo_url: values.logo_url || null,
        favicon_url: values.favicon_url || null,
        primary_color: values.primary_color || null,
        secondary_color: values.secondary_color || null,
        accent_color: values.accent_color || null,
        background_color: values.background_color || null,
        text_color: values.text_color || null,
        facebook_url: values.facebook_url ? normalizeSocialUrl(values.facebook_url) : null,
        instagram_url: values.instagram_url ? normalizeSocialUrl(values.instagram_url) : null,
        twitter_url: values.twitter_url ? normalizeSocialUrl(values.twitter_url) : null,
        linkedin_url: values.linkedin_url ? normalizeSocialUrl(values.linkedin_url) : null,
        youtube_url: values.youtube_url ? normalizeSocialUrl(values.youtube_url) : null,
        tiktok_url: values.tiktok_url ? normalizeSocialUrl(values.tiktok_url) : null,
      })
      .eq('id', business.id)

    if (error) {
      console.error('[updateBusinessSettings] update failed:', error.message)
      return { success: false, error: 'Something went wrong. Please try again.' }
    }

    // Colours in particular are read by the root layout on every route —
    // the whole layout must revalidate, not just '/'.
    revalidatePath('/', 'layout')

    return { success: true }
  } catch (err) {
    console.error('[updateBusinessSettings] unexpected error:', err)
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}
