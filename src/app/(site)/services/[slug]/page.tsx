// Next 16: params is a Promise and must be awaited (CLAUDE.md §7).
export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  return <main><h1>Service: {slug}</h1></main>
}
