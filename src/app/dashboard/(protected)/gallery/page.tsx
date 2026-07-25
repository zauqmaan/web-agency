import type { Metadata } from 'next'
import { getAllGallery } from '@/lib/supabase/server'
import GalleryManager from './GalleryManager'

export const metadata: Metadata = { title: 'Gallery', robots: { index: false, follow: false } }

export default async function DashboardGalleryPage() {
  const gallery = await getAllGallery()

  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold text-slate-900">Gallery</h1>
      <GalleryManager gallery={gallery} />
    </div>
  )
}
