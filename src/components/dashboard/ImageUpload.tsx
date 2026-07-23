'use client'

// Client-side resize/compress, then a real (byte-progress) upload straight to
// Supabase Storage's REST endpoint — @supabase/storage-js v2's upload() has no
// progress event, so the actual PUT is done by hand with XMLHttpRequest.
// Everything else (getPublicUrl, remove) goes through the normal client.
import { useEffect, useRef, useState, type ChangeEvent } from 'react'
import { Image as ImageIcon } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { cn } from '@/lib/utils'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Loader from '@/components/ui/Loader'

const BUCKET = 'images'
const MAX_FILE_BYTES = 10 * 1024 * 1024
const MAX_WIDTH = 1920
const QUALITY = 0.82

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

/** Downscale to at most MAX_WIDTH (never upscale) and re-encode as JPEG,
 *  keeping WebP if that's what was uploaded. */
async function resizeAndCompress(
  file: File
): Promise<{ blob: Blob; contentType: string; extension: string }> {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' })
  try {
    const scale = bitmap.width > MAX_WIDTH ? MAX_WIDTH / bitmap.width : 1
    const width = Math.round(bitmap.width * scale)
    const height = Math.round(bitmap.height * scale)

    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('Canvas is not supported in this browser.')
    ctx.drawImage(bitmap, 0, 0, width, height)

    const contentType = file.type === 'image/webp' ? 'image/webp' : 'image/jpeg'
    const extension = contentType === 'image/webp' ? 'webp' : 'jpg'

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, contentType, QUALITY)
    )
    if (!blob) throw new Error('Could not compress the image.')

    return { blob, contentType, extension }
  } finally {
    bitmap.close()
  }
}

/** Raw PUT to Storage's documented REST endpoint (a plain binary body, not
 *  the browser SDK's multipart upload) — the only way to get upload progress
 *  events, verified directly against this project's Storage API. */
function uploadToStorage({
  path,
  blob,
  contentType,
  accessToken,
  onProgress,
}: {
  path: string
  blob: Blob
  contentType: string
  accessToken: string
  onProgress: (pct: number) => void
}): Promise<void> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const apiKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  if (!supabaseUrl || !apiKey) {
    return Promise.reject(new Error('Missing Supabase configuration.'))
  }

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    xhr.open('POST', `${supabaseUrl}/storage/v1/object/${BUCKET}/${path}`)
    xhr.setRequestHeader('apikey', apiKey)
    xhr.setRequestHeader('Authorization', `Bearer ${accessToken}`)
    xhr.setRequestHeader('Content-Type', contentType)
    xhr.setRequestHeader('x-upsert', 'true')
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress(Math.round((event.loaded / event.total) * 100))
    }
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        onProgress(100)
        resolve()
      } else {
        reject(new Error(`Upload failed with status ${xhr.status}`))
      }
    }
    xhr.onerror = () => reject(new Error('Upload failed — network error.'))
    xhr.send(blob)
  })
}

function pathFromPublicUrl(url: string): string | null {
  const marker = `/object/public/${BUCKET}/`
  const index = url.indexOf(marker)
  return index === -1 ? null : url.slice(index + marker.length)
}

/** Best-effort cleanup — an orphaned Storage object is a cost problem, never
 *  a correctness one, so failures here are logged and swallowed. */
async function deleteByPublicUrl(url: string, knownPath?: string) {
  try {
    const path = knownPath ?? pathFromPublicUrl(url)
    if (!path) return
    const { error } = await createClient().storage.from(BUCKET).remove([path])
    if (error) console.error('[ImageUpload] cleanup delete failed:', error.message)
  } catch (err) {
    console.error('[ImageUpload] cleanup delete threw:', err)
  }
}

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
    if (file.size > MAX_FILE_BYTES) {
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

      const { data: publicUrlData } = supabase.storage.from(BUCKET).getPublicUrl(path)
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
