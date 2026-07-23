import type { Metadata } from 'next'
import { getBusinessProfile } from '@/lib/supabase/server'
import { getActiveTemplate } from '@/templates'
import SettingsForm from './SettingsForm'

export const metadata: Metadata = { title: 'Settings', robots: { index: false, follow: false } }

export default async function DashboardSettingsPage() {
  const business = await getBusinessProfile()
  const template = getActiveTemplate()

  if (!business) {
    return (
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Settings</h1>
        <p className="mt-2 text-sm text-slate-500">No business record found.</p>
      </div>
    )
  }

  return (
    <div className="max-w-3xl">
      <h1 className="mb-6 text-2xl font-semibold text-slate-900">Settings</h1>
      <SettingsForm business={business} template={template} />
    </div>
  )
}
