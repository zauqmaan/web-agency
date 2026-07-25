import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import JsonLd from '@/components/seo/JsonLd'
import { buildLocalBusinessJsonLd } from '@/lib/seo'
import { getBusinessProfile } from '@/lib/supabase/server'
import { getActiveTemplate } from '@/templates'

/**
 * Public site chrome. Wraps every page under (site) — home, about, services,
 * gallery, contact, booking, legal — with the template's Header and Footer.
 *
 * Deliberately not in the root layout: that also wraps /dashboard and /preview,
 * which must not inherit the public nav. The root layout keeps html/body, fonts
 * and brand variables; this group layout adds the marketing chrome.
 *
 * business is read cookie-lessly (getBusinessProfile) so the shell stays
 * statically prerenderable — a colour or content change reaches it through
 * revalidatePath from the dashboard, not a per-request fetch.
 *
 * The Header uses its default 'solid' variant: this one layer serves pages with
 * and without a full-bleed hero, and solid is legible on all of them.
 */
export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const template = getActiveTemplate()
  const business = await getBusinessProfile()

  return (
    <>
      <Header business={business} items={template.navigation} />
      <main className="flex-1">{children}</main>
      <Footer business={business} items={template.navigation} />
      {/* Sitewide, not per-page: LocalBusiness identity data doesn't change
       *  page to page, and every page under this layout benefits equally. */}
      {business ? <JsonLd data={buildLocalBusinessJsonLd(business)} /> : null}
    </>
  )
}
