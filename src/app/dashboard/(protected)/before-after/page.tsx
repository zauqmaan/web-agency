import type { Metadata } from 'next'
import { getAllBeforeAfters } from '@/lib/supabase/server'
import BeforeAfterManager from './BeforeAfterManager'

export const metadata: Metadata = { title: 'Before/After', robots: { index: false, follow: false } }

export default async function DashboardBeforeAfterPage() {
  const beforeAfters = await getAllBeforeAfters()

  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold text-slate-900">Before/After</h1>
      <BeforeAfterManager beforeAfters={beforeAfters} />
    </div>
  )
}
