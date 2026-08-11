import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, Building2, CalendarDays, MapPin } from 'lucide-react'
import Button from '@/components/ui/Button'
import { formatProjectDate, resolveProjectServices } from '@/lib/projects'
import type { Project } from '@/types/database'
import type { SectionProps } from '@/types/template'

/**
 * One project's detail page body. Server Component.
 *
 * Like ServiceDetail, this takes the standard SectionProps, which give it no
 * way to name *which* project — so the page narrows data.projects to the
 * single resolved row before rendering. See /projects/[slug]/page.tsx.
 */

function MetaRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof MapPin
  label: string
  value: string
}) {
  return (
    <div className="flex items-start gap-3">
      <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
      <div>
        <dt className="text-xs font-medium tracking-wide text-text/50 uppercase">{label}</dt>
        <dd className="text-text">{value}</dd>
      </div>
    </div>
  )
}

export default function ProjectDetail({ data, variant, label }: SectionProps) {
  const project: Project | undefined = data.projects[0]
  // The page 404s before reaching here when the slug doesn't resolve; this is
  // a backstop so a mis-wired caller renders nothing rather than throwing.
  if (!project) return null

  const services = resolveProjectServices(project, data.services)
  const date = formatProjectDate(project.completed_on)
  const gallery = project.images ?? []
  const hasMeta = Boolean(project.client_name || project.location || date)

  return (
    <section data-variant={variant} className="bg-background">
      <div className="mx-auto max-w-5xl px-4 py-12 md:py-20">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-sm text-primary transition hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          {label ?? 'All projects'}
        </Link>

        {project.category ? (
          <p className="mt-6 text-xs font-medium tracking-wide text-primary uppercase">
            {project.category}
          </p>
        ) : null}

        <h1 className="mt-2 text-4xl font-bold text-balance text-text sm:text-5xl">
          {project.title}
        </h1>

        {project.description ? (
          <p className="mt-4 max-w-2xl text-lg text-pretty text-text/70">{project.description}</p>
        ) : null}

        {project.cover_image_url ? (
          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-lg bg-text/5">
            <Image
              src={project.cover_image_url}
              // Real alt text, from the dashboard's required field. Unlike the
              // card thumbnails this image is the page's subject, not a
              // decorative repeat of an adjacent link label.
              alt={project.cover_image_alt ?? project.title}
              fill
              sizes="(min-width: 1024px) 64rem, 100vw"
              priority
              className="object-cover"
            />
          </div>
        ) : null}

        {hasMeta ? (
          <dl className="mt-8 grid gap-6 border-y border-text/10 py-6 sm:grid-cols-3">
            {project.client_name ? (
              <MetaRow icon={Building2} label="Client" value={project.client_name} />
            ) : null}
            {project.location ? (
              <MetaRow icon={MapPin} label="Location" value={project.location} />
            ) : null}
            {date ? <MetaRow icon={CalendarDays} label="Completed" value={date} /> : null}
          </dl>
        ) : null}

        {project.long_description ? (
          // whitespace-pre-line, not a markdown renderer: this column is plain
          // text from a textarea, and honouring the author's line breaks is
          // the whole of what it needs to do.
          <div className="mt-8 max-w-2xl text-pretty whitespace-pre-line text-text/85">
            {project.long_description}
          </div>
        ) : null}

        {services.length > 0 ? (
          <div className="mt-10">
            <h2 className="text-sm font-semibold tracking-wide text-text/50 uppercase">
              Services used
            </h2>
            {/* Links, not plain chips — cross-linking the portfolio into the
                service pages is the point of storing ids rather than text. */}
            <ul className="mt-3 flex flex-wrap gap-2">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 px-4 py-1.5 text-sm text-primary transition hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {gallery.length > 0 ? (
          <div className="mt-10">
            <h2 className="sr-only">Project images</h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              {gallery.map((image, i) => (
                <li key={`${image.url}-${i}`} className="relative aspect-[4/3] overflow-hidden rounded-lg bg-text/5">
                  <Image
                    src={image.url}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    loading="lazy"
                    className="object-cover"
                  />
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {project.project_url ? (
          <div className="mt-10">
            {/* `external` renders a plain anchor with target=_blank and
                rel="noopener noreferrer" — next/link's prefetching does
                nothing for an off-site URL. See ui/Button. */}
            <Button href={project.project_url} external>
              Visit project
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Button>
          </div>
        ) : null}
      </div>
    </section>
  )
}
