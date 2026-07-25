import type { Metadata } from 'next'
import { getAllFaqs } from '@/lib/supabase/server'
import FaqsManager from './FaqsManager'

export const metadata: Metadata = { title: 'FAQs', robots: { index: false, follow: false } }

export default async function DashboardFaqsPage() {
  const faqs = await getAllFaqs()

  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold text-slate-900">FAQs</h1>
      <FaqsManager faqs={faqs} />
    </div>
  )
}
