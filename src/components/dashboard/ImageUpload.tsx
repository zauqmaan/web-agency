'use client'

// Thin UI shell over the shared compress/upload pipeline in lib/storageUpload —
// everything else (getPublicUrl, remove) goes through the normal client.
import { useEffect, useRef, useState, type ChangeEvent } from 'react'
import { Image as ImageIcon } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import {
  STORAGE_BUCKET,
  MAX_UPLOAD_FILE_BYTES,
  resizeAndCompress,
  uploadToStorage,
  deleteByPublicUrl,
} from '@/lib/storageUpload'
import { cn } from '@/lib/utils'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Loader from '@/components/ui/Loader'

export interface ImageUploadValue {
  url: string
  alt: string
}

export interface ImageUploadProps {
  /** Path prefix inside the "images" bucket — e.g. "services", "gallery", "team". */
  entityType: string
  value: ImageUploadValue | null
  /** Called with the committed { url, alt } on Save, or null after Remove. */
  onChange: (value: ImageUploadValue | null) => void
  label?: string
  className?: string
  /** Off for images with no alt-text destination in the schema — a logo or
   *  favicon, not content the public site describes to screen readers.
   *  Defaults on: every content image (services, gallery, team, …) needs one. */
  requireAlt?: boolean
}

type Status = 'idle' | 'compressing' | 'uploading'

export default function ImageUpload({
  entityType,
  value,
  onChange,
  label,
  className,
  requireAlt = true,
}: ImageUploadProps) {
  const [status, setStatus] = useState<Status>('idle')
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [localPreview, setLocalPreview] = useState<string | null>(null)
  const [pending, setPending] = useState<{ url: string; path: string } | null>(null)
  const [altDraft, setAltDraft] = useState(value?.alt ?? '')
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Resync altDraft from the parent's value when it changes and there's no
  // in-progress edit of our own — done during render (not an effect) per
  // React's "adjusting state when a prop changes" pattern, so it doesn't
  // cause an extra commit.
  const [syncedAlt, setSyncedAlt] = useState(value?.alt ?? null)
  if (!pending && (value?.alt ?? null) !== syncedAlt) {
    setSyncedAlt(value?.alt ?? null)
    setAltDraft(value?.alt ?? '')
  }

  useEffect(() => {
    return () => {
      if (localPreview) URL.revokeObjectURL(localPreview)
    }
  }, [localPreview])

  const isBusy = status === 'compressing' || status === 'uploading'
  const displaySrc = pending?.url ?? localPreview ?? value?.url ?? null

  async function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return

    setError(null)

    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file.')
      return
    }
    if (file.size > MAX_UPLOAD_FILE_BYTES) {
      setError('Images must be smaller than 10MB.')
      return
    }

    // A prior selection was uploaded but never saved — it's about to be
    // replaced, so it would otherwise sit orphaned in the bucket forever.
    if (pending) void deleteByPublicUrl(pending.url, pending.path)
    setPending(null)

    setLocalPreview((prev) => {
      if (prev) URL.revokeObjectURL(prev)
      return URL.createObjectURL(file)
    })

    try {
      setStatus('compressing')
      const { blob, contentType, extension } = await resizeAndCompress(file)

      setStatus('uploading')
      setProgress(0)

      const supabase = createClient()
      const {
        data: { session },
      } = await supabase.auth.getSession()
      if (!session) {
        setError('Your session has expired. Please sign in again.')
        setStatus('idle')
        return
      }

      const path = `${entityType}/${crypto.randomUUID()}.${extension}`
      await uploadToStorage({
        path,
        blob,
        contentType,
        accessToken: session.access_token,
        onProgress: setProgress,
      })

      const { data: publicUrlData } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(path)
      setPending({ url: publicUrlData.publicUrl, path })
      setStatus('idle')
    } catch (err) {
      console.error('[ImageUpload] upload failed:', err)
      setError('Upload failed. Please try again.')
      setStatus('idle')
    }
  }

  function handleSave() {
    const alt = altDraft.trim()
    if (requireAlt && !alt) {
      setError('Alt text is required before saving.')
      return
    }
    if (!pending) return

    if (value?.url) void deleteByPublicUrl(value.url)

    onChange({ url: pending.url, alt })
    setPending(null)
    setError(null)
    if (localPreview) {
      URL.revokeObjectURL(localPreview)
      setLocalPreview(null)
    }
  }

  function handleCancelPending() {
    if (pending) void deleteByPublicUrl(pending.url, pending.path)
    setPending(null)
    setError(null)
    setAltDraft(value?.alt ?? '')
    if (localPreview) {
      URL.revokeObjectURL(localPreview)
      setLocalPreview(null)
    }
  }

  function handleRemove() {
    if (value?.url) void deleteByPublicUrl(value.url)
    onChange(null)
    setAltDraft('')
    setError(null)
  }

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      {label ? <span className="text-sm font-medium text-slate-700">{label}</span> : null}

      <div className="flex items-start gap-4">
        <div className="relative flex size-32 shrink-0 items-center justify-center overflow-hidden rounded-md border border-slate-200 bg-slate-50">
          {displaySrc ? (
            // Local blob: previews and freshly-uploaded Storage URLs both pass
            // through here. next/image can't optimise a blob: URL, and this is
            // an internal admin control, not the public site's perf budget.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={displaySrc} alt="" className="size-full object-cover" />
          ) : (
            <ImageIcon className="size-8 text-slate-300" />
          )}

          {isBusy ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-white/80 text-xs font-medium text-slate-600">
              <Loader size="sm" label={null} />
              <span>{status === 'compressing' ? 'Compressing…' : `${progress}%`}</span>
            </div>
          ) : null}
        </div>

        <div className="flex flex-1 flex-col gap-2">
          {status === 'uploading' ? (
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-slate-600 transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          ) : null}

          {pending ? (
            <>
              {requireAlt ? (
                <Input
                  label="Alt text"
                  required
                  value={altDraft}
                  onChange={(e) => setAltDraft(e.target.value)}
                  placeholder="Describe the image for screen readers and SEO"
                  error={error ?? undefined}
                />
              ) : null}
              <div className="flex gap-2">
                <Button type="button" size="sm" onClick={handleSave}>
                  Save
                </Button>
                <Button type="button" size="sm" variant="outline" onClick={handleCancelPending}>
                  Cancel
                </Button>
              </div>
              {!requireAlt && error ? (
                <p role="alert" className="text-sm text-red-600">
                  {error}
                </p>
              ) : null}
            </>
          ) : value ? (
            <>
              {value.alt ? <p className="text-sm text-slate-600">{value.alt}</p> : null}
              <div className="flex gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isBusy}
                >
                  Replace
                </Button>
                <Button type="button" size="sm" variant="ghost" onClick={handleRemove} disabled={isBusy}>
                  Remove
                </Button>
              </div>
              {error ? (
                <p role="alert" className="text-sm text-red-600">
                  {error}
                </p>
              ) : null}
            </>
          ) : (
            <>
              <Button
                type="button"
                size="sm"
                variant="outline"
                loading={isBusy}
                onClick={() => fileInputRef.current?.click()}
              >
                Choose image
              </Button>
              <p className="text-xs text-slate-500">JPEG, PNG or WebP — up to 10MB.</p>
              {error ? (
                <p role="alert" className="text-sm text-red-600">
                  {error}
                </p>
              ) : null}
            </>
          )}
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="sr-only"
      />
    </div>
  )
}
