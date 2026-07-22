// Next 16: params is a Promise and must be awaited (CLAUDE.md §7).
import { notFound } from 'next/navigation'
import ServiceDetail from '@/components/sections/ServiceDetail'
import { resolveColors } from '@/lib/colors'
import { getBusinessData } from '@/lib/supabase/server'
import { getActiveTemplate } from '@/templates'

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const data = await getBusinessData()

  const service = data.services.find((candidate) => candidate.slug === slug)
  if (!service) notFound()

  const template = getActiveTemplate()
  const colors = resolveColors(template, data.business)

  return (
    <main>
      <ServiceDetail
        // ServiceDetail takes the standard section props, which give it no way
        // to name *which* service — so narrowing to the resolved one is this
        // page's job. See the note at the top of ServiceDetail.
        data={{ ...data, services: [service] }}
        colors={colors}
        variant="default"
        label={template.labels?.services ? `All ${template.labels.services}` : 'All services'}
      />
    </main>
  )
}
