import type { Metadata } from 'next'
import { getSeoSettings } from '@/lib/supabase/server'
import SeoForm from './SeoForm'

export const metadata: Metadata = { title: 'SEO', robots: { index: false, follow: false } }

export default async function DashboardSeoPage() {
  const seo = await getSeoSettings()

  return (
    <div className="max-w-4xl">
      <h1 className="mb-6 text-2xl font-semibold text-slate-900">SEO</h1>
      <SeoForm seo={seo} />
    </div>
  )
}
