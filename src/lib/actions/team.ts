'use server'

// /dashboard/team mutations. Same conventions as services.ts (CLAUDE.md §4).
import { revalidatePath } from 'next/cache'
import type { z } from 'zod'
import { createClient } from '@/lib/supabase/server'
import { teamSchema, normalizeSocialUrl, toFieldErrors } from '@/lib/validation'

export interface TeamResult {
  success: boolean
  error?: string
  fieldErrors?: Record<string, string>
}

type TeamValues = z.infer<typeof teamSchema>

/**
 * The six social columns, ready to spread into an insert or an update: each
 * scheme-completed by normalizeSocialUrl(), and '' stored as NULL so an empty
 * field is absent rather than a blank link TeamGrid would still render.
 *
 * One helper instead of twelve near-identical lines across create and update —
 * the two drifting apart is exactly how a field ends up saving on add but
 * silently not on edit.
 */
function socialColumns(values: TeamValues) {
  return {
    facebook_url: values.facebook_url ? normalizeSocialUrl(values.facebook_url) : null,
    instagram_url: values.instagram_url ? normalizeSocialUrl(values.instagram_url) : null,
    twitter_url: values.twitter_url ? normalizeSocialUrl(values.twitter_url) : null,
    linkedin_url: values.linkedin_url ? normalizeSocialUrl(values.linkedin_url) : null,
    youtube_url: values.youtube_url ? normalizeSocialUrl(values.youtube_url) : null,
    tiktok_url: values.tiktok_url ? normalizeSocialUrl(values.tiktok_url) : null,
  }
}

export async function createTeamMember(input: Record<string, unknown>): Promise<TeamResult> {
  try {
    const parsed = teamSchema.safeParse(input)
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

    const { error } = await supabase.from('team').insert({
      business_id: business.id,
      name: values.name,
      role: values.role || null,
      bio: values.bio || null,
      image_url: values.image_url || null,
      email: values.email || null,
      ...socialColumns(values),
    })

    if (error) {
      console.error('[createTeamMember] insert failed:', error.message)
      return { success: false, error: 'Something went wrong. Please try again.' }
    }

    revalidatePath('/', 'layout')

    return { success: true }
  } catch (err) {
    console.error('[createTeamMember] unexpected error:', err)
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}

export async function updateTeamMember(
  id: string,
  input: Record<string, unknown>
): Promise<TeamResult> {
  try {
    const parsed = teamSchema.safeParse(input)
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

    const { error } = await supabase
      .from('team')
      .update({
        name: values.name,
        role: values.role || null,
        bio: values.bio || null,
        image_url: values.image_url || null,
        email: values.email || null,
        ...socialColumns(values),
      })
      .eq('id', id)

    if (error) {
      console.error('[updateTeamMember] update failed:', error.message)
      return { success: false, error: 'Something went wrong. Please try again.' }
    }

    revalidatePath('/', 'layout')

    return { success: true }
  } catch (err) {
    console.error('[updateTeamMember] unexpected error:', err)
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}

export async function deleteTeamMember(id: string): Promise<TeamResult> {
  try {
    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return { success: false, error: 'You must be signed in.' }
    }

    const { error } = await supabase.from('team').delete().eq('id', id)

    if (error) {
      console.error('[deleteTeamMember] delete failed:', error.message)
      return { success: false, error: 'Something went wrong. Please try again.' }
    }

    revalidatePath('/', 'layout')

    return { success: true }
  } catch (err) {
    console.error('[deleteTeamMember] unexpected error:', err)
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}

/** Persists a full drag-to-reorder pass: orderedIds[i] gets sort_order = i. */
export async function reorderTeam(orderedIds: string[]): Promise<TeamResult> {
  try {
    if (orderedIds.length === 0) {
      return { success: true }
    }

    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return { success: false, error: 'You must be signed in.' }
    }

    const results = await Promise.all(
      orderedIds.map((id, index) => supabase.from('team').update({ sort_order: index }).eq('id', id))
    )

    const failed = results.find((result) => result.error)
    if (failed?.error) {
      console.error('[reorderTeam] update failed:', failed.error.message)
      return { success: false, error: "Couldn't save the new order. Please try again." }
    }

    revalidatePath('/', 'layout')

    return { success: true }
  } catch (err) {
    console.error('[reorderTeam] unexpected error:', err)
    return { success: false, error: "Couldn't save the new order. Please try again." }
  }
}
