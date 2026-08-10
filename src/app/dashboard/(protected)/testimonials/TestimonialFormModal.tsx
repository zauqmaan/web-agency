'use client'

// Add/edit form for one testimonial, in a Modal. Mirrors
// dashboard/services/ServiceFormModal.tsx's pattern (RHF + zodResolver for
// instant feedback, the Server Action is the real gate — CLAUDE.md §4).
import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Star } from 'lucide-react'
import type { z } from 'zod'
import Modal from '@/components/ui/Modal'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import Button from '@/components/ui/Button'
import SuggestField from '@/components/ui/SuggestField'
import ImageUpload from '@/components/dashboard/ImageUpload'
import { createTestimonial, updateTestimonial } from '@/lib/actions/testimonials'
import { testimonialSchema } from '@/lib/validation'
import { cn } from '@/lib/utils'
import type { Testimonial } from '@/types/database'

type TestimonialFormValues = z.infer<typeof testimonialSchema>

/** 0 is a genuine "no rating" state, not a fallback — a legacy/imported
 *  testimonial can have a null rating in the database, and that must stay
 *  visibly unset here rather than silently displaying as some default
 *  number of filled stars (CLAUDE.md §6, "handle empty data gracefully").
 *  Clicking the already-selected star clears it back to unset, same as the
 *  explicit "Clear" link, for anyone who wouldn't think to try that. */
function StarRatingInput({
  value,
  onChange,
  error,
}: {
  value: number
  onChange: (rating: number) => void
  error?: string
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-text">Rating</span>
      <div className="flex items-center gap-2">
        <div role="radiogroup" aria-label="Rating" className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={value === n}
              aria-label={`${n} star${n === 1 ? '' : 's'}`}
              onClick={() => onChange(value === n ? 0 : n)}
              className="rounded p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Star
                className={cn(
                  'size-6',
                  n <= value ? 'fill-amber-400 text-amber-400' : 'fill-none text-slate-300'
                )}
              />
            </button>
          ))}
        </div>
        {value === 0 ? (
          <span className="text-sm text-slate-500">No rating</span>
        ) : (
          <button
            type="button"
            onClick={() => onChange(0)}
            className="text-sm text-slate-500 underline-offset-2 hover:text-slate-900 hover:underline"
          >
            Clear
          </button>
        )}
      </div>
      {error ? (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export default function TestimonialFormModal({
  testimonial,
  services,
  onClose,
}: {
  /** null creates a new testimonial; otherwise the row being edited. */
  testimonial: Testimonial | null
  /** Existing `service` values, offered as dropdown entries. */
  services: string[]
  onClose: () => void
}) {
  const isEditing = testimonial !== null

  const {
    register,
    handleSubmit,
    setError,
    control,
    formState: { errors, isSubmitting },
  } = useForm<TestimonialFormValues>({
    resolver: zodResolver(testimonialSchema),
    defaultValues: {
      name: testimonial?.name ?? '',
      // A brand-new testimonial defaults to 5 (matches the DB column's own
      // DEFAULT 5) — an honest new value, not a substitution for existing
      // data. Editing one that already has no rating shows that honestly as
      // unset (0) instead.
      rating: testimonial ? (testimonial.rating ?? 0) : 5,
      text: testimonial?.text ?? '',
      image_url: testimonial?.image_url ?? '',
      service: testimonial?.service ?? '',
      featured: testimonial?.featured ?? false,
    },
  })

  const [banner, setBanner] = useState<string | null>(null)

  const onSubmit = handleSubmit(async (values) => {
    setBanner(null)
    const result = isEditing
      ? await updateTestimonial(testimonial.id, values)
      : await createTestimonial(values)

    if (result.success) {
      onClose()
      return
    }
    if (result.fieldErrors) {
      for (const [field, message] of Object.entries(result.fieldErrors)) {
        setError(field as keyof TestimonialFormValues, { message })
      }
    }
    setBanner(result.error ?? 'Please check the form and try again.')
  })

  return (
    <Modal open onClose={onClose} title={isEditing ? 'Edit testimonial' : 'Add testimonial'} size="lg">
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
        <Input label="Name" required error={errors.name?.message} {...register('name')} />

        <Controller
          control={control}
          name="rating"
          render={({ field }) => (
            <StarRatingInput
              value={field.value}
              onChange={field.onChange}
              error={errors.rating?.message}
            />
          )}
        />

        <Textarea
          label="Testimonial text"
          required
          rows={4}
          error={errors.text?.message}
          {...register('text')}
        />

        <Controller
          control={control}
          name="service"
          render={({ field }) => (
            <SuggestField
              label="Service"
              placeholder="Which service is this about?"
              options={services}
              noneLabel="No service"
              addLabel="Add new service…"
              value={field.value ?? ''}
              onChange={field.onChange}
              error={errors.service?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="image_url"
          render={({ field }) => (
            <div className="flex flex-col gap-2">
              <ImageUpload
                entityType="testimonials"
                label="Photo"
                requireAlt={false}
                value={field.value ? { url: field.value, alt: '' } : null}
                onChange={(next) => field.onChange(next?.url ?? '')}
              />
              {errors.image_url ? (
                <p role="alert" className="text-sm text-red-600">
                  {errors.image_url.message}
                </p>
              ) : null}
            </div>
          )}
        />

        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" className="size-4 rounded border-slate-300" {...register('featured')} />
          Featured
        </label>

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
            {isSubmitting ? 'Saving…' : isEditing ? 'Save changes' : 'Add testimonial'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
