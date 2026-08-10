// Client-side resize/compress, then a real (byte-progress) upload straight to
// Supabase Storage's REST endpoint. Shared by ImageUpload (one image at a
// time) and GalleryUploadModal (many at once) — extracted here rather than
// duplicated, since both need the exact same compress/upload/cleanup pipeline.
import { createClient } from '@/lib/supabase/client'

export const STORAGE_BUCKET = 'images'
export const MAX_UPLOAD_FILE_BYTES = 10 * 1024 * 1024
const MAX_WIDTH = 1920
const QUALITY = 0.82

/** Downscale to at most MAX_WIDTH (never upscale) and re-encode as JPEG,
 *  keeping WebP if that's what was uploaded. */
export async function resizeAndCompress(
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
export function uploadToStorage({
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
    xhr.open('POST', `${supabaseUrl}/storage/v1/object/${STORAGE_BUCKET}/${path}`)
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

export function pathFromPublicUrl(url: string): string | null {
  const marker = `/object/public/${STORAGE_BUCKET}/`
  const index = url.indexOf(marker)
  return index === -1 ? null : url.slice(index + marker.length)
}

/** Best-effort cleanup — an orphaned Storage object is a cost problem, never
 *  a correctness one, so failures here are logged and swallowed. */
export async function deleteByPublicUrl(url: string, knownPath?: string) {
  try {
    const path = knownPath ?? pathFromPublicUrl(url)
    if (!path) return
    const { error } = await createClient().storage.from(STORAGE_BUCKET).remove([path])
    if (error) console.error('[storageUpload] cleanup delete failed:', error.message)
  } catch (err) {
    console.error('[storageUpload] cleanup delete threw:', err)
  }
}

/** Resolves the current session's access token, or null if signed out. */
export async function getStorageAccessToken(): Promise<string | null> {
  const supabase = createClient()
  const {
    data: { session },
  } = await supabase.auth.getSession()
  return session?.access_token ?? null
}
