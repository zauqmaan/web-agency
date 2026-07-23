import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import BookingForm from '@/components/sections/BookingForm'
import { resolveColors } from '@/lib/colors'
import { buildPageMetadata } from '@/lib/seo'
import { getBusinessData, getBusinessProfile, getSeoSettings } from '@/lib/supabase/server'
import { getActiveTemplate, isPageEnabled } from '@/templates'

export async function generateMetadata(): Promise<Metadata> {
  const template = getActiveTemplate()
  const [business, seo] = await Promise.all([getBusinessProfile(), getSeoSettings()])
  const name = business?.name?.trim() || 'Us'
  const heading = template.forms.booking.label
  return buildPageMetadata({
    title: `${heading} | ${name}`,
    description: `Book with ${name} — pick a time and we'll confirm the details.`,
    seo,
  })
}

export default async function BookingPage() {
  const template = getActiveTemplate()
  if (!isPageEnabled(template, 'booking')) notFound()

  const data = await getBusinessData()
  const colors = resolveColors(template, data.business)

  // BookingForm reads the active template itself for its fields and submit label,
  // and shows an "online booking isn't available" message when the template has
  // booking disabled — so the page just hands it the standard section props.
  return (
    <BookingForm
      data={data}
      colors={colors}
      images={template.images}
      variant="default"
      label={template.forms.booking.label}
    />
  )
}
