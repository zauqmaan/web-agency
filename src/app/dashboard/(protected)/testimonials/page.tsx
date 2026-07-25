import type { Metadata } from 'next'
import { getAllTestimonials } from '@/lib/supabase/server'
import TestimonialsManager from './TestimonialsManager'

export const metadata: Metadata = { title: 'Testimonials', robots: { index: false, follow: false } }

export default async function DashboardTestimonialsPage() {
  const testimonials = await getAllTestimonials()

  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold text-slate-900">Testimonials</h1>
      <TestimonialsManager testimonials={testimonials} />
    </div>
  )
}
