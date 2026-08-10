'use client'

// Edit form for one existing gallery row (image, alt text, category).
// Uploading several new images at once is GalleryUploadModal instead — see
// GalleryManager for why the two are split.
import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import type { z } from 'zod'
import Modal from '@/components/ui/Modal'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import SuggestField from '@/components/ui/SuggestField'
import ImageUpload from '@/components/dashboard/ImageUpload'
import { updateGalleryItem } from '@/lib/actions/gallery'
import { galleryItemSchema } from '@/lib/validation'
import type { GalleryItem } from '@/types/database'

type GalleryItemFormValues = z.infer<typeof galleryItemSchema>

export default function GalleryEditModal({
  item,
  categories,
  onClose,
}: {
  item: GalleryItem
  categories: string[]
  onClose: () => void
}) {
  const {
    register,
    handleSubmit,
    setError,
    control,
    formState: { errors, isSubmitting },
  } = useForm<GalleryItemFormValues>({
    resolver: zodResolver(galleryItemSchema),
    defaultValues: {
      image_url: item.image_url,
      alt_text: item.alt_text ?? '',
      category: item.category ?? '',
    },
  })

  const [banner, setBanner] = useState<string | null>(null)

  const onSubmit = handleSubmit(async (values) => {
    setBanner(null)
    const result = await updateGalleryItem(item.id, values)

    if (result.success) {
      onClose()
      return
    }
    if (result.fieldErrors) {
      for (const [field, message] of Object.entries(result.fieldErrors)) {
        setError(field as keyof GalleryItemFormValues, { message })
      }
    }
    setBanner(result.error ?? 'Please check the form and try again.')
  })

  return (
    <Modal open onClose={onClose} title="Edit image" size="md">
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
        <Controller
          control={control}
          name="image_url"
          render={({ field }) => (
            <div className="flex flex-col gap-2">
              <ImageUpload
                entityType="gallery"
                label="Image"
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

        <Input
          label="Alt text"
          required
          helpText="Describes the image for screen readers and SEO."
          error={errors.alt_text?.message}
          {...register('alt_text')}
        />

        <Controller
          control={control}
          name="category"
          render={({ field }) => (
            <SuggestField
              label="Category"
              options={categories}
              noneLabel="No category"
              addLabel="Add new category…"
              value={field.value ?? ''}
              onChange={field.onChange}
              error={errors.category?.message}
            />
          )}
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
            {isSubmitting ? 'Saving…' : 'Save changes'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
