import Image from 'next/image'
import Link from 'next/link'
import { CalendarDays, MapPin } from 'lucide-react'
import Card from '@/components/ui/Card'
import { formatProjectDate, projectHref } from '@/lib/projects'
import type { Project } from '@/types/database'
import type { SectionProps } from '@/types/template'

/**
 * Portfolio listing. Server Component, following the pattern set by
 * ServicesGrid: four props, brand utilities rather than the `colors` object,
 * explicit `sizes` on every image, and an unknown variant falling through to
 * the default.
 *
 * Distinct from Gallery, which is a wall of images. Every card here links to a
 * /projects/[slug] detail page.
 *
 * Variants:
 *   cards     — image cards in a 3-up grid. The default.
 *   featured  — the first project spans full width, the rest follow as cards.
 *               For a home-page section that wants one hero piece of work.
 */

function ProjectImage({ project, sizes }: { project: Project; sizes: string }) {
  // Cover first, then the first gallery image, then a brand gradient — a
  // project with no photo at all still looks deliberate rather than broken
  // (same call ServicesGrid makes).
  const src = project.cover_image_url || project.images?.[0]?.url

  if (!src) {
    return (
      <div aria-hidden="true" className="size-full bg-gradient-to-br from-primary to-secondary" />
    )
  }

  return (
    <Image
      src={src}
      // The title labels the link this image sits inside, so repeating it here
      // would make a screen reader announce the project twice.
      alt=""
      fill
      sizes={sizes}
      className="object-cover transition-transform duration-300 group-hover:scale-105"
    />
  )
}

function ProjectMeta({ project }: { project: Project }) {
  const date = formatProjectDate(project.completed_on)
  if (!project.location && !date) return null

  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-text/60">
      {project.location ? (
        <span className="flex items-center gap-1.5">
          <MapPin aria-hidden="true" className="size-4" />
          {project.location}
        </span>
      ) : null}
      {date ? (
        <span className="flex items-center gap-1.5">
          <CalendarDays aria-hidden="true" className="size-4" />
          {date}
        </span>
      ) : null}
    </div>
  )
}

function ProjectCard({ project, wide }: { project: Project; wide: boolean }) {
  return (
    <Card
      as="li"
      variant="bordered"
      padding="none"
      interactive
      className={wide ? 'group flex flex-col sm:col-span-2 lg:col-span-3' : 'group flex flex-col'}
    >
      <Link
        href={projectHref(project)}
        className="flex h-full flex-col rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <div className={wide ? 'relative aspect-[21/9] w-full overflow-hidden' : 'relative aspect-[3/2] w-full overflow-hidden'}>
          <ProjectImage
            project={project}
            sizes={
              wide
                ? '100vw'
                : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'
            }
          />
        </div>

        <div className="flex flex-1 flex-col p-5">
          {project.category ? (
            <p className="mb-2 text-xs font-medium tracking-wide text-primary uppercase">
              {project.category}
            </p>
          ) : null}

          <h3 className="text-lg font-semibold text-text transition group-hover:text-primary">
            {project.title}
          </h3>

          {project.client_name ? (
            <p className="mt-1 text-sm text-text/60">for {project.client_name}</p>
          ) : null}

          {project.description ? (
            <p className="mt-2 text-sm text-pretty text-text/70">{project.description}</p>
          ) : null}

          {/* mt-auto pins the meta row to the bottom so cards with differing
           *  description lengths still line up. */}
          <div className="mt-auto">
            <ProjectMeta project={project} />
          </div>
        </div>
      </Link>
    </Card>
  )
}

export default function ProjectsGrid({ data, variant, label }: SectionProps) {
  const { projects } = data
  const heading = label ?? 'Projects'

  return (
    <section data-variant={variant} className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 md:py-20">
        <h2 className="text-3xl font-bold text-balance text-text sm:text-4xl">{heading}</h2>

        {/* Zero projects renders a short line rather than nothing. This
         *  component also backs /projects, where returning null would leave a
         *  completely blank page (CLAUDE.md §6). */}
        {projects.length === 0 ? (
          <p className="mt-4 text-text/60">
            No projects listed here just yet — please get in touch and we will gladly talk you
            through our recent work.
          </p>
        ) : (
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                // Only the 'featured' variant promotes anything, and only the
                // first card — everything else (including an unknown variant)
                // renders a uniform grid.
                wide={variant === 'featured' && i === 0}
              />
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
