'use server'

// /dashboard/blog mutations. Same conventions as services.ts: typed result,
// server-side Zod re-validation, an explicit auth.getUser() check even though
// RLS ("auth all posts") already gates the write, and a try/catch that never
// throws to the client (CLAUDE.md §4).
//
// No reorderPosts here — posts carry no sort_order, they sort by
// published_at DESC.
import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { buildPostSchema, toFieldErrors } from '@/lib/validation'

export interface PostResult {
  success: boolean
  error?: string
  fieldErrors?: Record<string, string>
}

/** Postgres SQLSTATE for a unique-constraint violation. posts has exactly one
 *  unique constraint (business_id, slug), so any 23505 here is that one. */
const UNIQUE_VIOLATION = '23505'

function isSlugConflict(error: { code?: string }): boolean {
  return error.code === UNIQUE_VIOLATION
}

const SLUG_CONFLICT_MESSAGE = 'That slug is already in use. Please choose a different one.'

/**
 * Resolve the stored published_at from the form's date-only field.
 *
 * - An explicit date wins, so a post can be backdated (or scheduled forward).
 * - Blank + publishing keeps whatever the row already had, or stamps now for
 *   a post being published for the first time — so a client who never touches
 *   the date field still gets a sensible one.
 * - Blank + draft clears it, which is also how an editor deliberately resets a
 *   date: clear the field.
 *
 * The date is anchored to UTC midnight explicitly rather than relying on
 * Date's bare-'YYYY-MM-DD' parsing, so the value round-trips to the same day
 * when the form re-reads it via toISOString().slice(0, 10).
 */
function resolvePublishedAt(
  value: string,
  isPublished: boolean,
  existing: string | null
): string | null {
  if (value !== '') return new Date(`${value}T00:00:00Z`).toISOString()
  if (!isPublished) return null
  return existing ?? new Date().toISOString()
}

export async function createPost(input: Record<string, unknown>): Promise<PostResult> {
  try {
    // No currentSlug to grandfather — a brand-new post always validates the
    // strict slug format.
    const parsed = buildPostSchema().safeParse(input)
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

    const { error } = await supabase.from('posts').insert({
      business_id: business.id,
      title: values.title,
      slug: values.slug,
      excerpt: values.excerpt || null,
      content: values.content || null,
      cover_image_url: values.cover_image_url || null,
      cover_image_alt: values.cover_image_alt || null,
      category: values.category || null,
      author_name: values.author_name || null,
      is_published: values.is_published,
      published_at: resolvePublishedAt(values.published_at, values.is_published, null),
      seo_title: values.seo_title || null,
      seo_description: values.seo_description || null,
    })

    if (error) {
      if (isSlugConflict(error)) {
        return { success: false, fieldErrors: { slug: SLUG_CONFLICT_MESSAGE } }
      }
      console.error('[createPost] insert failed:', error.message)
      return { success: false, error: 'Something went wrong. Please try again.' }
    }

    // Posts render at /blog and /blog/[slug] — revalidate everything rather
    // than tracking each consumer. sitemap.ts is a separate route outside the
    // (site) layout tree, so it needs its own explicit revalidation to pick up
    // the new slug.
    revalidatePath('/', 'layout')
    revalidatePath('/sitemap.xml')

    return { success: true }
  } catch (err) {
    console.error('[createPost] unexpected error:', err)
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}

export async function updatePost(id: string, input: Record<string, unknown>): Promise<PostResult> {
  try {
    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return { success: false, error: 'You must be signed in.' }
    }

    // Fetched before validating: the schema needs this row's current slug to
    // grandfather it in if it predates the strict format (see validation.ts).
    // published_at comes along so a blank date field can preserve the existing
    // stamp rather than silently re-dating the post to today.
    const { data: existing } = await supabase
      .from('posts')
      .select('slug, published_at')
      .eq('id', id)
      .maybeSingle<{ slug: string; published_at: string | null }>()

    const parsed = buildPostSchema(existing?.slug).safeParse(input)
    if (!parsed.success) {
      return { success: false, fieldErrors: toFieldErrors(parsed.error) }
    }
    const values = parsed.data

    const { error } = await supabase
      .from('posts')
      .update({
        title: values.title,
        slug: values.slug,
        excerpt: values.excerpt || null,
        content: values.content || null,
        cover_image_url: values.cover_image_url || null,
        cover_image_alt: values.cover_image_alt || null,
        category: values.category || null,
        author_name: values.author_name || null,
        is_published: values.is_published,
        published_at: resolvePublishedAt(
          values.published_at,
          values.is_published,
          existing?.published_at ?? null
        ),
        seo_title: values.seo_title || null,
        seo_description: values.seo_description || null,
      })
      .eq('id', id)

    if (error) {
      if (isSlugConflict(error)) {
        return { success: false, fieldErrors: { slug: SLUG_CONFLICT_MESSAGE } }
      }
      console.error('[updatePost] update failed:', error.message)
      return { success: false, error: 'Something went wrong. Please try again.' }
    }

    // sitemap.ts is outside the (site) layout tree — see createPost.
    revalidatePath('/', 'layout')
    revalidatePath('/sitemap.xml')

    return { success: true }
  } catch (err) {
    console.error('[updatePost] unexpected error:', err)
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}

export async function deletePost(id: string): Promise<PostResult> {
  try {
    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return { success: false, error: 'You must be signed in.' }
    }

    const { error } = await supabase.from('posts').delete().eq('id', id)

    if (error) {
      console.error('[deletePost] delete failed:', error.message)
      return { success: false, error: 'Something went wrong. Please try again.' }
    }

    // sitemap.ts is outside the (site) layout tree — see createPost.
    revalidatePath('/', 'layout')
    revalidatePath('/sitemap.xml')

    return { success: true }
  } catch (err) {
    console.error('[deletePost] unexpected error:', err)
    return { success: false, error: 'Something went wrong. Please try again.' }
  }
}
