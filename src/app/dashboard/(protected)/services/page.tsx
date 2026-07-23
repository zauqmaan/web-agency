import type { Metadata } from 'next'
import { getAllServices } from '@/lib/supabase/server'
import ServicesManager from './ServicesManager'

export const metadata: Metadata = { title: 'Services', robots: { index: false, follow: false } }

export default async function DashboardServicesPage() {
  const services = await getAllServices()

  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold text-slate-900">Services</h1>
      <ServicesManager services={services} />
    </div>
  )
}
