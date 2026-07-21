import type { Metadata } from 'next'

// Local demos only — never indexed.
export const metadata: Metadata = { robots: { index: false, follow: false } }

export default async function PreviewPage({
  params,
}: {
  params: Promise<{ template: string }>
}) {
  const { template } = await params
  return <main><h1>Preview: {template}</h1></main>
}
