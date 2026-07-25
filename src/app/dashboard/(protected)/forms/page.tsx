import type { Metadata } from 'next'
import { getAllFormSubmissions } from '@/lib/supabase/server'
import FormSubmissions from '@/components/dashboard/FormSubmissions'

export const metadata: Metadata = { title: 'Forms', robots: { index: false, follow: false } }

export default async function DashboardFormsPage() {
  const submissions = await getAllFormSubmissions()

  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold text-slate-900">Forms</h1>
      <FormSubmissions submissions={submissions} />
    </div>
  )
}
