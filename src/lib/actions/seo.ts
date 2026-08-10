'use server'

// /dashboard/seo mutation. Same conventions as settings.ts: typed result,
// server-side Zod re-validation, an explicit auth.getUser() check even though
// RLS ("auth all seo_settings" — see policies.sql) already gates the write,
// and a try/catch that never throws to the client (CLAUDE.md §4).
//
// upsert() rather than update(): unlike `business`, a fresh deployment isn't
// guaranteed to have seeded a seo_settings row (the demo seed does, but a
// real client's first deployment might not), so the first save here needs to
// insert, and every one after needs to update the same row. business_id's
// UNIQUE constraint (schema.sql) is the conflict target.
import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { seoSettingsSchema, toFieldErrors } from '@/lib/validation'

export interface SeoSettingsResult {
  success: boolean
  error?: string
  fieldErrors?: Record<string, string>
}

export async function updateSeoSettings(
  input: Record<string, unknown>
): Promise<SeoSettingsResult> {
  try {
    const parsed = seoSettingsSchema.safeParse(input)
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

    const keywords = (values.home_keywords ?? '')
      .split(',')
      .map((keyword) => keyword.trim())
      .filter(Boolean)

    const { error } = await supabase.from('seo_settings').upsert(
      {
        business_id: business.id,
        home_title: values.home_title || null,
        home_description: values.home_description || null,
        home_keywords: keywords.length > 0 ? keywords : null,
        about_title: values.about_title || null,
        about_description: values.about_description || null,
        services_title: values.services_title || null,
        services_description: values.services_description || null,
        contact_title: values.contact_title || null,
        contact_description: values.contact_description || null,
        og_image_url: values.og_image_url || null,
        google_site_verification: values.google_site_verification || null,
        google_analytics_id: values.google_analytics_id || null,
      },
      { onConflict: 'business_id' }
    )

    if (error) {
      console.error('[updateSeoSettings] upsert failed:', error.message)
      return { success: false, error: 'Something went wrong. Please try again.' }
    }

    // SEO fields feed generateMetadata on the home page and every other
    // public page (buildHomeMetadata / buildPageMetadata) — revalidate
    // everything rather than tracking each consumer.
    revalidatePath('/', 'layout')

    return { success: true }
  } catch (err) {
    console.error('[updateSeoSettings] unexpected error:', err)
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}
