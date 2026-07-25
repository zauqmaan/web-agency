import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ContactForm from '@/components/sections/ContactForm'
import MapSection from '@/components/sections/MapSection'
import JsonLd from '@/components/seo/JsonLd'
import { resolveColors } from '@/lib/colors'
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo'
import { getBusinessData, getBusinessProfile, getSeoSettings } from '@/lib/supabase/server'
import { getActiveTemplate, isPageEnabled } from '@/templates'

export async function generateMetadata(): Promise<Metadata> {
  const [business, seo] = await Promise.all([getBusinessProfile(), getSeoSettings()])
  const name = business?.name?.trim() || 'Us'
  return buildPageMetadata({
    title: seo?.contact_title?.trim() || `Contact | ${name}`,
    description:
      seo?.contact_description?.trim() || `Get in touch with ${name} — we'd love to hear from you.`,
    path: '/contact',
    seo,
    business,
  })
}

export default async function ContactPage() {
  const template = getActiveTemplate()
  if (!isPageEnabled(template, 'contact')) notFound()

  const data = await getBusinessData()
  const colors = resolveColors(template, data.business)
  const shared = { data, colors, images: template.images }

  return (
    <>
      {/* See about/page.tsx for why this sr-only h1 exists. Named "Contact",
       *  not ContactForm's own "Send us a message" label — that's the form's
       *  subheading, not the page's topic. */}
      <h1 className="sr-only">Contact</h1>
      <ContactForm {...shared} variant="default" label="Send us a message" />
      {/* MapSection returns null when there's neither a map embed nor an address,
       *  so a business that hasn't set a location simply shows the form alone. */}
      <MapSection {...shared} variant="embedded" label="Find us" />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />
    </>
  )
}
