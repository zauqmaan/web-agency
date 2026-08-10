'use client'

// Add/edit form for one service, in a Modal. Mirrors BusinessForm/SettingsForm's
// pattern (RHF + zodResolver for instant feedback, the Server Action is the
// real gate — CLAUDE.md §4) plus a live slug field: typing the title fills the
// slug via slugify() until the user hand-edits it, at which point their edit
// wins. Editing an existing service starts with the slug already locked — its
// slug is already meaningful (URLs, SEO) and must not shift just because the
// title changed.
import { useMemo, useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import type { z } from 'zod'
import Modal from '@/components/ui/Modal'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import Button from '@/components/ui/Button'
import SuggestField from '@/components/ui/SuggestField'
import ImageUpload from '@/components/dashboard/ImageUpload'
import { createService, updateService } from '@/lib/actions/services'
import { buildServiceSchema } from '@/lib/validation'
import { slugify } from '@/lib/utils'
import type { Service } from '@/types/database'

type ServiceFormValues = z.infer<ReturnType<typeof buildServiceSchema>>

export default function ServiceFormModal({
  service,
  categories,
  onClose,
}: {
  /** null creates a new service; otherwise the row being edited. */
  service: Service | null
  /** Existing category values, offered as dropdown entries. */
  categories: string[]
  onClose: () => void
}) {
  const isEditing = service !== null

  // Grandfathers the service's existing slug into the resolver — see
  // buildServiceSchema()'s doc comment for why. A brand-new service (no slug
  // to grandfather) always validates the strict format.
  const schema = useMemo(() => buildServiceSchema(service?.slug), [service])

  const {
    register,
    handleSubmit,
    setError,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ServiceFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: service?.title ?? '',
      slug: service?.slug ?? '',
      description: service?.description ?? '',
      long_description: service?.long_description ?? '',
      price: service?.price ?? '',
      price_numeric: service?.price_numeric != null ? String(service.price_numeric) : '',
      duration: service?.duration ?? '',
      category: service?.category ?? '',
      image_url: service?.image_url ?? '',
      featured: service?.featured ?? false,
      is_published: service?.is_published ?? true,
    },
  })

  const [banner, setBanner] = useState<string | null>(null)
  const [slugLocked, setSlugLocked] = useState(isEditing)

  const onSubmit = handleSubmit(async (values) => {
    setBanner(null)
    const result = isEditing ? await updateService(service.id, values) : await createService(values)

    if (result.success) {
      onClose()
      return
    }
    if (result.fieldErrors) {
      for (const [field, message] of Object.entries(result.fieldErrors)) {
        setError(field as keyof ServiceFormValues, { message })
      }
    }
    setBanner(result.error ?? 'Please check the form and try again.')
  })

  return (
    <Modal open onClose={onClose} title={isEditing ? 'Edit service' : 'Add service'} size="lg">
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
          helpText="Used in the service's URL. Auto-generated from the title — edit to customize."
          error={errors.slug?.message}
          {...register('slug', {
            onChange: () => setSlugLocked(true),
          })}
        />

        <Textarea
          label="Short description"
          rows={2}
          helpText="Shown on the services list."
          error={errors.description?.message}
          {...register('description')}
        />

        <Textarea
          label="Long description"
          rows={5}
          helpText="Shown on the service's detail page."
          error={errors.long_description?.message}
          {...register('long_description')}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Price (display text)"
            placeholder="e.g. From $45"
            error={errors.price?.message}
            {...register('price')}
          />
          <Input
            label="Price (numeric)"
            inputMode="decimal"
            placeholder="45.00"
            helpText="Optional — powers sorting and structured data, not shown directly."
            error={errors.price_numeric?.message}
            {...register('price_numeric')}
          />
          <Input
            label="Duration"
            placeholder="e.g. 45 min"
            error={errors.duration?.message}
            {...register('duration')}
          />
          <Controller
            control={control}
            name="category"
            render={({ field }) => (
              <SuggestField
                label="Category"
                placeholder="e.g. Haircuts"
                options={categories}
                noneLabel="No category"
                addLabel="Add new category…"
                value={field.value ?? ''}
                onChange={field.onChange}
                error={errors.category?.message}
              />
            )}
          />
        </div>

        <Controller
          control={control}
          name="image_url"
          render={({ field }) => (
            <div className="flex flex-col gap-2">
              <ImageUpload
                entityType="services"
                label="Image"
                requireAlt={false}
                value={field.value ? { url: field.value, alt: '' } : null}
                onChange={(next) => field.onChange(next?.url ?? '')}
              />
              {/* ImageUpload has no error prop of its own — without this, a
                  validation failure on image_url blocks submit with zero
                  feedback, since it never reaches the onSubmit banner below. */}
              {errors.image_url ? (
                <p role="alert" className="text-sm text-red-600">
                  {errors.image_url.message}
                </p>
              ) : null}
            </div>
          )}
        />

        <div className="flex flex-wrap gap-6">
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input type="checkbox" className="size-4 rounded border-slate-300" {...register('featured')} />
            Featured
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              className="size-4 rounded border-slate-300"
              {...register('is_published')}
            />
            Published
          </label>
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
            {isSubmitting ? 'Saving…' : isEditing ? 'Save changes' : 'Add service'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
