'use client'

// Add/edit form for one project, in a Modal. Mirrors ServiceFormModal's
// pattern (RHF + zodResolver for instant feedback, the Server Action is the
// real gate — CLAUDE.md §4) plus the same live slug behaviour: typing the name
// fills the slug via slugify() until the user hand-edits it. Editing an
// existing project starts with the slug already locked — its slug is already
// meaningful (URLs, SEO) and must not shift because the name changed.
import { useMemo, useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Trash2 } from 'lucide-react'
import type { z } from 'zod'
import Modal from '@/components/ui/Modal'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import Select from '@/components/ui/Select'
import Button from '@/components/ui/Button'
import SuggestField from '@/components/ui/SuggestField'
import ImageUpload from '@/components/dashboard/ImageUpload'
import { createProject, updateProject } from '@/lib/actions/projects'
import { buildProjectSchema } from '@/lib/validation'
import { slugify } from '@/lib/utils'
import type { Project, ProjectImage, Service } from '@/types/database'

type ProjectFormValues = z.infer<ReturnType<typeof buildProjectSchema>>

/** completed_on is a DATE column, so the ISO date is already exactly what
 *  <input type="date"> wants — sliced rather than run through a local-time
 *  Date, which could shift it by a day. */
function toDateInputValue(value: string | null): string {
  if (!value) return ''
  return value.slice(0, 10)
}

/**
 * The project's photo set. Each row is one ImageUpload, which already speaks
 * { url, alt } — the exact shape stored in the images JSONB column, so no
 * translation is needed in either direction.
 *
 * A row is only appended once its upload commits, so a half-finished upload
 * can never be saved as an image with an empty URL.
 */
function ProjectImagesField({
  value,
  onChange,
  error,
}: {
  value: ProjectImage[]
  onChange: (next: ProjectImage[]) => void
  error?: string
}) {
  // Bumped on every add, to reset the "add another" uploader back to empty
  // without it holding on to the image just committed.
  const [addKey, setAddKey] = useState(0)

  function replaceAt(index: number, next: ProjectImage | null) {
    if (!next) {
      onChange(value.filter((_, i) => i !== index))
      return
    }
    onChange(value.map((image, i) => (i === index ? next : image)))
  }

  return (
    <div className="flex flex-col gap-3">
      <span className="text-sm font-medium text-slate-700">Images</span>
      <p className="-mt-2 text-sm text-slate-500">
        Shown on the project&rsquo;s own page, below the details. Alt text is required on each
        one.
      </p>

      {value.length > 0 ? (
        <ul className="flex flex-col gap-3">
          {value.map((image, index) => (
            <li
              key={`${image.url}-${index}`}
              className="flex items-start gap-3 rounded-md border border-slate-200 p-3"
            >
              <div className="min-w-0 flex-1">
                <ImageUpload
                  entityType="projects"
                  value={image}
                  onChange={(next) => replaceAt(index, next)}
                />
              </div>
              <button
                type="button"
                onClick={() => replaceAt(index, null)}
                aria-label={`Remove image ${index + 1}`}
                className="rounded-md p-2 text-slate-500 hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
              >
                <Trash2 className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="rounded-md border border-dashed border-slate-300 p-3">
        <ImageUpload
          key={addKey}
          entityType="projects"
          label={value.length === 0 ? 'Add an image' : 'Add another image'}
          value={null}
          onChange={(next) => {
            if (!next) return
            onChange([...value, next])
            setAddKey((k) => k + 1)
          }}
        />
      </div>

      {error ? (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  )
}

/** "Services used" — checkboxes over the live services list. Stores ids, which
 *  is what lets the public page link each one through to /services/[slug]. */
function ServicesUsedField({
  services,
  value,
  onChange,
}: {
  services: Service[]
  value: string[]
  onChange: (next: string[]) => void
}) {
  const selected = useMemo(() => new Set(value), [value])

  if (services.length === 0) {
    return (
      <div className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-slate-700">Services used</span>
        <p className="text-sm text-slate-500">
          No services to choose from yet — add some under Services first.
        </p>
      </div>
    )
  }

  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="text-sm font-medium text-slate-700">Services used</legend>
      <p className="text-sm text-slate-500">
        Linked on the project page, so visitors can jump straight to the service.
      </p>
      <div className="grid gap-2 sm:grid-cols-2">
        {services.map((service) => (
          <label key={service.id} className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              className="size-4 rounded border-slate-300"
              checked={selected.has(service.id)}
              onChange={(e) => {
                if (e.target.checked) {
                  onChange([...value, service.id])
                } else {
                  onChange(value.filter((id) => id !== service.id))
                }
              }}
            />
            {service.title}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export default function ProjectFormModal({
  project,
  categories,
  services,
  onClose,
}: {
  /** null creates a new project; otherwise the row being edited. */
  project: Project | null
  /** Existing category values, offered as dropdown entries. */
  categories: string[]
  services: Service[]
  onClose: () => void
}) {
  const isEditing = project !== null

  // Grandfathers the project's existing slug into the resolver — see
  // buildProjectSchema()'s doc comment for why.
  const schema = useMemo(() => buildProjectSchema(project?.slug), [project])

  const {
    register,
    handleSubmit,
    setError,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: project?.title ?? '',
      slug: project?.slug ?? '',
      category: project?.category ?? '',
      client_name: project?.client_name ?? '',
      location: project?.location ?? '',
      completed_on: toDateInputValue(project?.completed_on ?? null),
      description: project?.description ?? '',
      long_description: project?.long_description ?? '',
      cover_image_url: project?.cover_image_url ?? '',
      cover_image_alt: project?.cover_image_alt ?? '',
      images: project?.images ?? [],
      service_ids: project?.service_ids ?? [],
      project_url: project?.project_url ?? '',
      is_published: project?.is_published ?? true,
    },
  })

  const [banner, setBanner] = useState<string | null>(null)
  const [slugLocked, setSlugLocked] = useState(isEditing)

  const onSubmit = handleSubmit(async (values) => {
    setBanner(null)
    const result = isEditing ? await updateProject(project.id, values) : await createProject(values)

    if (result.success) {
      onClose()
      return
    }
    if (result.fieldErrors) {
      for (const [field, message] of Object.entries(result.fieldErrors)) {
        setError(field as keyof ProjectFormValues, { message })
      }
    }
    setBanner(result.error ?? 'Please check the form and try again.')
  })

  return (
    <Modal open onClose={onClose} title={isEditing ? 'Edit project' : 'Add project'} size="lg">
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
        <Input
          label="Name"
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
          helpText="Used in the project's URL. Auto-generated from the name — edit to customize."
          error={errors.slug?.message}
          {...register('slug', { onChange: () => setSlugLocked(true) })}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Controller
            control={control}
            name="category"
            render={({ field }) => (
              <SuggestField
                label="Category"
                placeholder="e.g. Kitchen Remodel"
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
            label="Client"
            placeholder="e.g. The Harper Family"
            error={errors.client_name?.message}
            {...register('client_name')}
          />
          <Input
            label="Location"
            placeholder="e.g. Portland, OR"
            error={errors.location?.message}
            {...register('location')}
          />
          <Input
            label="Completed"
            type="date"
            helpText="Shown as month and year."
            error={errors.completed_on?.message}
            {...register('completed_on')}
          />
        </div>

        <Textarea
          label="Short description"
          rows={2}
          helpText="Shown on the projects list."
          error={errors.description?.message}
          {...register('description')}
        />

        <Textarea
          label="Full description"
          rows={6}
          helpText="Shown on the project's own page. Line breaks are preserved."
          error={errors.long_description?.message}
          {...register('long_description')}
        />

        <Controller
          control={control}
          name="cover_image_url"
          render={({ field }) => (
            <div className="flex flex-col gap-2">
              <ImageUpload
                entityType="projects"
                label="Cover image"
                value={field.value ? { url: field.value, alt: '' } : null}
                onChange={(next) => {
                  field.onChange(next?.url ?? '')
                  // ImageUpload owns the alt text alongside the URL, so commit
                  // both together — otherwise removing an image would leave
                  // its alt text behind on the row.
                  setValue('cover_image_alt', next?.alt ?? '', { shouldValidate: true })
                }}
              />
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

        <Controller
          control={control}
          name="images"
          render={({ field }) => (
            <ProjectImagesField
              value={field.value ?? []}
              onChange={field.onChange}
              error={errors.images?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="service_ids"
          render={({ field }) => (
            <ServicesUsedField
              services={services}
              value={field.value ?? []}
              onChange={field.onChange}
            />
          )}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Project URL"
            placeholder="example.com/case-study"
            helpText="Optional link out to the finished work."
            error={errors.project_url?.message}
            {...register('project_url')}
          />
          <Controller
            control={control}
            name="is_published"
            render={({ field }) => (
              <Select
                label="Status"
                helpText="Drafts are saved but never appear on the public site."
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
            {isSubmitting ? 'Saving…' : isEditing ? 'Save changes' : 'Add project'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
