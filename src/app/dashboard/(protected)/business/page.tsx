import type { Metadata } from 'next'
import { getBusinessProfile } from '@/lib/supabase/server'
import BusinessForm from './BusinessForm'

export const metadata: Metadata = { title: 'Business', robots: { index: false, follow: false } }

export default async function DashboardBusinessPage() {
  const business = await getBusinessProfile()

  if (!business) {
    return (
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Business</h1>
        <p className="mt-2 text-sm text-slate-500">No business record found.</p>
      </div>
    )
  }

  return (
    <div className="max-w-3xl">
      <h1 className="mb-6 text-2xl font-semibold text-slate-900">Business</h1>
      <BusinessForm business={business} />
    </div>
  )
}
