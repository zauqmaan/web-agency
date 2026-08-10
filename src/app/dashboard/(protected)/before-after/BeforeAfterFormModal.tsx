'use client'

// Add/edit form for one before/after pair, in a Modal. Mirrors
// dashboard/services/ServiceFormModal.tsx's pattern (RHF + zodResolver for
// instant feedback, the Server Action is the real gate — CLAUDE.md §4).
import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import type { z } from 'zod'
import Modal from '@/components/ui/Modal'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import Button from '@/components/ui/Button'
import ImageUpload from '@/components/dashboard/ImageUpload'
import { createBeforeAfter, updateBeforeAfter } from '@/lib/actions/beforeAfters'
import { beforeAfterSchema } from '@/lib/validation'
import type { BeforeAfter } from '@/types/database'

type BeforeAfterFormValues = z.infer<typeof beforeAfterSchema>

export default function BeforeAfterFormModal({
  item,
  onClose,
}: {
  /** null creates a new pair; otherwise the row being edited. */
  item: BeforeAfter | null
  onClose: () => void
}) {
  const isEditing = item !== null

  const {
    register,
    handleSubmit,
    setError,
    control,
    formState: { errors, isSubmitting },
  } = useForm<BeforeAfterFormValues>({
    resolver: zodResolver(beforeAfterSchema),
    defaultValues: {
      before_image_url: item?.before_image_url ?? '',
      after_image_url: item?.after_image_url ?? '',
      title: item?.title ?? '',
      description: item?.description ?? '',
    },
  })

  const [banner, setBanner] = useState<string | null>(null)

  const onSubmit = handleSubmit(async (values) => {
    setBanner(null)
    const result = isEditing
      ? await updateBeforeAfter(item.id, values)
      : await createBeforeAfter(values)

    if (result.success) {
      onClose()
      return
    }
    if (result.fieldErrors) {
      for (const [field, message] of Object.entries(result.fieldErrors)) {
        setError(field as keyof BeforeAfterFormValues, { message })
      }
    }
    setBanner(result.error ?? 'Please check the form and try again.')
  })

  return (
    <Modal
      open
      onClose={onClose}
      title={isEditing ? 'Edit before/after' : 'Add before/after'}
      size="lg"
    >
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Controller
            control={control}
            name="before_image_url"
            render={({ field }) => (
              <div className="flex flex-col gap-2">
                <ImageUpload
                  entityType="before-after"
                  label="Before image"
                  requireAlt={false}
                  value={field.value ? { url: field.value, alt: '' } : null}
                  onChange={(next) => field.onChange(next?.url ?? '')}
                />
                {errors.before_image_url ? (
                  <p role="alert" className="text-sm text-red-600">
                    {errors.before_image_url.message}
                  </p>
                ) : null}
              </div>
            )}
          />
          <Controller
            control={control}
            name="after_image_url"
            render={({ field }) => (
              <div className="flex flex-col gap-2">
                <ImageUpload
                  entityType="before-after"
                  label="After image"
                  requireAlt={false}
                  value={field.value ? { url: field.value, alt: '' } : null}
                  onChange={(next) => field.onChange(next?.url ?? '')}
                />
                {errors.after_image_url ? (
                  <p role="alert" className="text-sm text-red-600">
                    {errors.after_image_url.message}
                  </p>
                ) : null}
              </div>
            )}
          />
        </div>

        <Input label="Title" error={errors.title?.message} {...register('title')} />
        <Textarea
          label="Description"
          rows={3}
          error={errors.description?.message}
          {...register('description')}
        />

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
            {isSubmitting ? 'Saving…' : isEditing ? 'Save changes' : 'Add before/after'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
