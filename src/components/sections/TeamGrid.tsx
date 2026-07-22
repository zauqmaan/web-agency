import Image from 'next/image'
import { Mail } from 'lucide-react'
import Card from '@/components/ui/Card'
import type { Team } from '@/types/database'
import type { SectionProps } from '@/types/template'

/**
 * Team. Server Component, following the pattern set by Hero — nothing here is
 * interactive.
 */

/* lucide-react v1 removed every brand icon — importing { Linkedin } from it
 * yields undefined and renders nothing. Same inline path Footer.tsx uses. */
const LINKEDIN_PATH =
  'M6.9 8.5v12H3V8.5zM4.9 2.5a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 0 1 0-4.6M21 13.7v6.8h-3.9v-6.3c0-1.6-.6-2.6-2-2.6-1.1 0-1.7.7-2 1.4-.1.3-.1.6-.1 1v6.5H9.2s.05-10.9 0-12h3.9v1.7a3.9 3.9 0 0 1 3.5-1.9c2.5 0 4.4 1.7 4.4 5.4'

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4">
      <path d={LINKEDIN_PATH} />
    </svg>
  )
}

function TeamMember({ member }: { member: Team }) {
  return (
    <Card as="li" variant="bordered" padding="none" className="flex flex-col overflow-hidden">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-text/5">
        {member.image_url ? (
          <Image
            src={member.image_url}
            // The name is directly below in the caption; naming the portrait too
            // makes a screen reader read the person twice.
            alt=""
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            loading="lazy"
            className="object-cover"
          />
        ) : (
          // Initials rather than a silhouette icon — a grid of identical
          // placeholder avatars reads as broken.
          <span
            aria-hidden="true"
            className="flex size-full items-center justify-center bg-primary/10 text-3xl font-semibold text-primary"
          >
            {member.name.trim().charAt(0).toUpperCase()}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-semibold text-text">{member.name}</h3>
        {member.role ? <p className="mt-0.5 text-sm text-primary">{member.role}</p> : null}
        {member.bio ? (
          <p className="mt-3 text-sm text-pretty text-text/70">{member.bio}</p>
        ) : null}

        {member.email || member.linkedin_url ? (
          // mt-auto pins the contact row to the bottom so cards with differing
          // bio lengths still line up.
          <ul className="mt-auto flex items-center gap-1 pt-4">
            {member.email ? (
              <li>
                <a
                  href={`mailto:${member.email}`}
                  aria-label={`Email ${member.name}`}
                  className="inline-flex size-9 items-center justify-center rounded-md text-text/60 transition hover:bg-text/10 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <Mail aria-hidden="true" className="size-4" />
                </a>
              </li>
            ) : null}
            {member.linkedin_url ? (
              <li>
                <a
                  href={member.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} on LinkedIn`}
                  className="inline-flex size-9 items-center justify-center rounded-md text-text/60 transition hover:bg-text/10 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <LinkedinIcon />
                </a>
              </li>
            ) : null}
          </ul>
        ) : null}
      </div>
    </Card>
  )
}

export default function TeamGrid({ data, variant, label }: SectionProps) {
  const { team } = data

  // No team members renders nothing — there is no /team route depending on this
  // for a body, so an empty band would just be noise. Same call as About,
  // Stats and Testimonials (CLAUDE.md §6).
  if (team.length === 0) return null

  return (
    <section data-variant={variant} className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 md:py-20">
        <h2 className="mb-8 text-3xl font-bold text-balance text-text sm:text-4xl">
          {label ?? 'Meet the team'}
        </h2>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <TeamMember key={member.id} member={member} />
          ))}
        </ul>
      </div>
    </section>
  )
}
