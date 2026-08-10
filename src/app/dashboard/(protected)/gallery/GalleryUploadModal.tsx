'use client'

// Multi-file upload: pick several images at once, each gets its own required
// alt-text field once uploaded, sharing one category for the batch. Plain
// React state rather than RHF — the "form" here is a dynamic upload queue,
// not a fixed set of named fields, so a field array would buy nothing.
//
// Reuses the same compress/upload pipeline as ImageUpload.tsx (lib/storageUpload)
// rather than driving N single-image ImageUpload widgets, since only one
// widget can own the file input's "choose" affordance sensibly for a batch.
import { useRef, useState } from 'react'
import { Image as ImageIcon, X } from 'lucide-react'
import Modal from '@/components/ui/Modal'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import Loader from '@/components/ui/Loader'
import {
  MAX_UPLOAD_FILE_BYTES,
  resizeAndCompress,
  uploadToStorage,
  deleteByPublicUrl,
  getStorageAccessToken,
} from '@/lib/storageUpload'
import { createClient } from '@/lib/supabase/client'
import { createGalleryItems } from '@/lib/actions/gallery'
import { cn } from '@/lib/utils'

interface PendingUpload {
  id: string
  fileName: string
  status: 'compressing' | 'uploading' | 'done' | 'error'
  progress: number
  url: string | null
  path: string | null
  alt: string
  error: string | null
}

export default function GalleryUploadModal({
  categories,
  onClose,
}: {
  categories: string[]
  onClose: () => void
}) {
  const [category, setCategory] = useState('')
  const [pending, setPending] = useState<PendingUpload[]>([])
  const [banner, setBanner] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  function updateItem(id: string, patch: Partial<PendingUpload>) {
    setPending((prev) => prev.map((item) => (item.id === id ? { ...item, ...patch } : item)))
  }

  async function processFile(id: string, file: File, accessToken: string) {
    try {
      updateItem(id, { status: 'compressing' })
      const { blob, contentType, extension } = await resizeAndCompress(file)

      updateItem(id, { status: 'uploading', progress: 0 })
      const path = `gallery/${crypto.randomUUID()}.${extension}`
      await uploadToStorage({
        path,
        blob,
        contentType,
        accessToken,
        onProgress: (pct) => updateItem(id, { progress: pct }),
      })

      const { data } = createClient().storage.from('images').getPublicUrl(path)
      updateItem(id, { status: 'done', url: data.publicUrl, path })
    } catch (err) {
      console.error('[GalleryUploadModal] upload failed:', err)
      updateItem(id, { status: 'error', error: 'Upload failed. Please remove and try again.' })
    }
  }

  async function handleFilesSelected(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return
    setBanner(null)

    const accessToken = await getStorageAccessToken()
    if (!accessToken) {
      setBanner('Your session has expired. Please sign in again.')
      return
    }

    const files = Array.from(fileList)
    const accepted: { id: string; file: File }[] = []

    for (const file of files) {
      if (!file.type.startsWith('image/')) {
        setBanner('Please choose image files only.')
        continue
      }
      if (file.size > MAX_UPLOAD_FILE_BYTES) {
        setBanner('Images must be smaller than 10MB.')
        continue
      }
      accepted.push({ id: crypto.randomUUID(), file })
    }

    if (accepted.length === 0) return

    setPending((prev) => [
      ...prev,
      ...accepted.map(({ id, file }) => ({
        id,
        fileName: file.name,
        status: 'compressing' as const,
        progress: 0,
        url: null,
        path: null,
        alt: '',
        error: null,
      })),
    ])

    await Promise.all(accepted.map(({ id, file }) => processFile(id, file, accessToken)))
  }

  function removePending(id: string) {
    const item = pending.find((p) => p.id === id)
    if (item?.url) void deleteByPublicUrl(item.url, item.path ?? undefined)
    setPending((prev) => prev.filter((p) => p.id !== id))
  }

  function handleClose() {
    // Uploaded-but-uncommitted images would otherwise sit orphaned in Storage.
    for (const item of pending) {
      if (item.url) void deleteByPublicUrl(item.url, item.path ?? undefined)
    }
    onClose()
  }

  const isBusy = pending.some((p) => p.status === 'compressing' || p.status === 'uploading')
  const hasErrors = pending.some((p) => p.status === 'error')
  const readyItems = pending.filter((p) => p.status === 'done')
  const missingAlt = readyItems.some((p) => p.alt.trim() === '')
  const canSubmit = pending.length > 0 && !isBusy && !hasErrors && !missingAlt
  const addLabel =
    readyItems.length === 0 ? 'Add images' : `Add ${readyItems.length} image${readyItems.length === 1 ? '' : 's'}`

  async function handleSubmit() {
    setBanner(null)
    setSubmitting(true)
    const result = await createGalleryItems({
      category,
      items: readyItems.map((p) => ({ image_url: p.url, alt_text: p.alt })),
    })
    setSubmitting(false)

    if (result.success) {
      onClose()
      return
    }
    setBanner(result.error ?? 'Please check the form and try again.')
  }

  return (
    <Modal open onClose={handleClose} title="Add images" size="lg">
      <div className="flex flex-col gap-4">
        <Input
          label="Category"
          helpText="Applied to every image in this batch."
          list="gallery-upload-category-options"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <datalist id="gallery-upload-category-options">
          {categories.map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>

        <div>
          <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()}>
            Choose images
          </Button>
          <p className="mt-1 text-xs text-slate-500">
            JPEG, PNG or WebP — up to 10MB each. Select multiple files at once.
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="sr-only"
            onChange={(e) => {
              void handleFilesSelected(e.target.files)
              e.target.value = ''
            }}
          />
        </div>

        {pending.length > 0 ? (
          <ul className="flex flex-col gap-3">
            {pending.map((item) => (
              <li
                key={item.id}
                className="flex items-start gap-3 rounded-md border border-slate-200 bg-white p-3"
              >
                <div className="relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-md bg-slate-100">
                  {item.url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.url} alt="" className="size-full object-cover" />
                  ) : (
                    <ImageIcon className="size-5 text-slate-300" aria-hidden="true" />
                  )}
                  {item.status === 'compressing' || item.status === 'uploading' ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-0.5 bg-white/80 text-[10px] font-medium text-slate-600">
                      <Loader size="sm" label={null} />
                      <span>{item.status === 'compressing' ? '…' : `${item.progress}%`}</span>
                    </div>
                  ) : null}
                </div>

                <div className="min-w-0 flex-1">
                  {item.status === 'error' ? (
                    <p role="alert" className="text-sm text-red-600">
                      {item.error}
                    </p>
                  ) : item.status === 'done' ? (
                    <Input
                      label="Alt text"
                      required
                      value={item.alt}
                      onChange={(e) => updateItem(item.id, { alt: e.target.value })}
                      placeholder="Describe the image for screen readers and SEO"
                      error={
                        item.alt.trim() === '' && !isBusy ? 'Alt text is required.' : undefined
                      }
                    />
                  ) : (
                    <p className={cn('truncate text-sm text-slate-500')}>{item.fileName}</p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => removePending(item.id)}
                  aria-label={`Remove ${item.fileName}`}
                  className="shrink-0 rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                >
                  <X className="size-4" />
                </button>
              </li>
            ))}
          </ul>
        ) : null}

        {banner ? (
          <p role="alert" className="text-sm text-red-600">
            {banner}
          </p>
        ) : null}

        <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
          <Button type="button" variant="outline" onClick={handleClose} disabled={submitting}>
            Cancel
          </Button>
          <Button type="button" loading={submitting} disabled={!canSubmit} onClick={handleSubmit}>
            {submitting ? 'Saving…' : addLabel}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
