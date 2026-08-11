'use client'

// Add/edit form for one blog post, in a Modal. Mirrors ServiceFormModal's
// pattern (RHF + zodResolver for instant feedback, the Server Action is the
// real gate — CLAUDE.md §4) plus the same live slug behaviour: typing the
// title fills the slug via slugify() until the user hand-edits it. Editing an
// existing post starts with the slug already locked — its slug is already
// meaningful (URLs, SEO) and must not shift because the title changed.
//
// The body is a rich-text document edited through RichTextEditor and stored as
// JSON — see the note at the top of src/lib/richtext.ts for why a tree rather
// than HTML. Posts written before the editor existed hold markdown in the same
// column and are converted when opened here.
import { useMemo, useState } from 'react'
import { useForm, useWatch, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import type { z } from 'zod'
import Modal from '@/components/ui/Modal'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import Select from '@/components/ui/Select'
import Button from '@/components/ui/Button'
import SuggestField from '@/components/ui/SuggestField'
import ImageUpload from '@/components/dashboard/ImageUpload'
import RichTextEditor from '@/components/dashboard/RichTextEditor'
import { createPost, updatePost } from '@/lib/actions/posts'
import { buildPostSchema } from '@/lib/validation'
import { slugify } from '@/lib/utils'
import type { Post } from '@/types/database'

type PostFormValues = z.infer<ReturnType<typeof buildPostSchema>>

/** published_at is stored anchored to UTC midnight (see resolvePublishedAt in
 *  lib/actions/posts.ts). Slicing the ISO string keeps the date the editor
 *  picked, where a local-time conversion could shift it by a day. */
function toDateInputValue(value: string | null): string {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return date.toISOString().slice(0, 10)
}

export default function PostFormModal({
  post,
  categories,
  onClose,
}: {
  /** null creates a new post; otherwise the row being edited. */
  post: Post | null
  /** Existing category values, offered as dropdown entries. */
  categories: string[]
  onClose: () => void
}) {
  const isEditing = post !== null

  // Grandfathers the post's existing slug into the resolver — see
  // buildPostSchema()'s doc comment for why. A brand-new post (no slug to
  // grandfather) always validates the strict format.
  const schema = useMemo(() => buildPostSchema(post?.slug), [post])

  const {
    register,
    handleSubmit,
    setError,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<PostFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: post?.title ?? '',
      slug: post?.slug ?? '',
      excerpt: post?.excerpt ?? '',
      content: post?.content ?? '',
      cover_image_url: post?.cover_image_url ?? '',
      cover_image_alt: post?.cover_image_alt ?? '',
      category: post?.category ?? '',
      author_name: post?.author_name ?? '',
      is_published: post?.is_published ?? false,
      published_at: toDateInputValue(post?.published_at ?? null),
      seo_title: post?.seo_title ?? '',
      seo_description: post?.seo_description ?? '',
    },
  })

  const [banner, setBanner] = useState<string | null>(null)
  const [slugLocked, setSlugLocked] = useState(isEditing)

  // useWatch rather than the form's watch(): it subscribes to just this field
  // instead of re-rendering the whole form on every keystroke, and it's the
  // API React Compiler can actually memoize.
  const coverAlt = useWatch({ control, name: 'cover_image_alt' })

  const onSubmit = handleSubmit(async (values) => {
    setBanner(null)
    const result = isEditing ? await updatePost(post.id, values) : await createPost(values)

    if (result.success) {
      onClose()
      return
    }
    if (result.fieldErrors) {
      for (const [field, message] of Object.entries(result.fieldErrors)) {
        setError(field as keyof PostFormValues, { message })
      }
    }
    setBanner(result.error ?? 'Please check the form and try again.')
  })

  return (
    <Modal open onClose={onClose} title={isEditing ? 'Edit post' : 'Add post'} size="lg">
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
        <Input
          label="Title"
          required
          error={errors.title?.message}
          {...register('title', {
            onChange: (e) => {
              if (!slugLocked) setValue('slug', slugify(e.target.value), { shouldValidate: true })
            },
          })}
        />

        <Input
          label="Slug"
          required
          helpText="Used in the post's URL. Auto-generated from the title — edit to customize."
          error={errors.slug?.message}
          {...register('slug', {
            onChange: () => setSlugLocked(true),
          })}
        />

        <Textarea
          label="Excerpt"
          rows={2}
          helpText="Short summary shown on the blog index and in link previews."
          error={errors.excerpt?.message}
          {...register('excerpt')}
        />

        {/* No Write/Preview toggle any more: the editor *is* the preview.
            Formatting is applied live, so there is nothing to switch to. */}
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-slate-700">Content</span>
          <Controller
            control={control}
            name="content"
            render={({ field }) => (
              <RichTextEditor
                value={field.value ?? ''}
                onChange={field.onChange}
                error={errors.content?.message}
              />
            )}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Author name"
            placeholder="e.g. Jane Doe"
            error={errors.author_name?.message}
            {...register('author_name')}
          />
          <Controller
            control={control}
            name="category"
            render={({ field }) => (
              <SuggestField
                label="Category"
                placeholder="e.g. News"
                options={categories}
                noneLabel="No category"
                addLabel="Add new category…"
                value={field.value ?? ''}
                onChange={field.onChange}
                error={errors.category?.message}
              />
            )}
          />
          <Input
            label="Publish date"
            type="date"
            helpText="Leave blank to use today's date when you publish."
            error={errors.published_at?.message}
            {...register('published_at')}
          />
          {/* Was a lone "Published" checkbox at the foot of the modal, under the
              collapsed SEO block — nobody found it, and "leave Published
              unticked" is a roundabout way to say "keep this a draft". Two named
              states, up here with the other post metadata, say it directly.
              The column is still the same boolean. */}
          <Controller
            control={control}
            name="is_published"
            render={({ field }) => (
              <Select
                label="Status"
                helpText="Drafts are saved but never appear on the public blog."
                options={[
                  { value: 'draft', label: 'Draft' },
                  { value: 'published', label: 'Published' },
                ]}
                value={field.value ? 'published' : 'draft'}
                onChange={(e) => field.onChange(e.target.value === 'published')}
                error={errors.is_published?.message}
              />
            )}
          />
        </div>

        <Controller
          control={control}
          name="cover_image_url"
          render={({ field }) => (
            <div className="flex flex-col gap-2">
              <ImageUpload
                entityType="posts"
                label="Cover image"
                value={field.value ? { url: field.value, alt: coverAlt ?? '' } : null}
                onChange={(next) => {
                  field.onChange(next?.url ?? '')
                  // ImageUpload owns the alt text alongside the URL, so commit
                  // both together — otherwise removing an image would leave its
                  // alt text behind on the row.
                  setValue('cover_image_alt', next?.alt ?? '', { shouldValidate: true })
                }}
              />
              {/* ImageUpload has no error prop of its own — without this, a
                  validation failure on cover_image_url blocks submit with zero
                  feedback, since it never reaches the onSubmit banner below. */}
              {errors.cover_image_url ? (
                <p role="alert" className="text-sm text-red-600">
                  {errors.cover_image_url.message}
                </p>
              ) : null}
              {errors.cover_image_alt ? (
                <p role="alert" className="text-sm text-red-600">
                  {errors.cover_image_alt.message}
                </p>
              ) : null}
            </div>
          )}
        />

        <details className="rounded-md border border-slate-200 p-3">
          <summary className="cursor-pointer text-sm font-medium text-slate-700">
            SEO overrides
          </summary>
          <div className="mt-3 flex flex-col gap-4">
            <Input
              label="SEO title"
              helpText="Defaults to the post title when blank."
              error={errors.seo_title?.message}
              {...register('seo_title')}
            />
            <Textarea
              label="SEO description"
              rows={2}
              helpText="Defaults to the excerpt when blank."
              error={errors.seo_description?.message}
              {...register('seo_description')}
            />
          </div>
        </details>

        {banner ? (
          <p role="alert" className="text-sm text-red-600">
            {banner}
          </p>
        ) : null}

        <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
          <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button type="submit" loading={isSubmitting}>
            {isSubmitting ? 'Saving…' : isEditing ? 'Save changes' : 'Add post'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
