import Image from 'next/image'
import { Mail } from 'lucide-react'
import Card from '@/components/ui/Card'
import SocialIcon, { SOCIAL_FIELDS } from '@/components/ui/SocialIcon'
import type { Team } from '@/types/database'
import type { SectionProps } from '@/types/template'

/**
 * Team. Server Component, following the pattern set by Hero — nothing here is
 * interactive.
 */

/** Shared by the email link and every social link, so the contact row stays
 *  one consistent set of icon buttons. */
const CONTACT_LINK_CLASSES =
  'inline-flex size-9 items-center justify-center rounded-md text-text/60 transition hover:bg-text/10 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

function TeamMember({ member }: { member: Team }) {
  // Only the networks this member actually filled in. A member with none gets
  // no icon row at all rather than a row of dead links (CLAUDE.md §6).
  const socials = SOCIAL_FIELDS.map((field) => ({ ...field, url: member[field.column] })).filter(
    (field) => field.url && field.url.trim() !== ''
  )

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

        {member.email || socials.length > 0 ? (
          // mt-auto pins the contact row to the bottom so cards with differing
          // bio lengths still line up. flex-wrap because a member with an email
          // and all six networks overflows one card's width.
          <ul className="mt-auto flex flex-wrap items-center gap-1 pt-4">
            {member.email ? (
              <li>
                <a
                  href={`mailto:${member.email}`}
                  aria-label={`Email ${member.name}`}
                  className={CONTACT_LINK_CLASSES}
                >
                  <Mail aria-hidden="true" className="size-4" />
                </a>
              </li>
            ) : null}
            {socials.map((social) => (
              <li key={social.key}>
                <a
                  href={social.url ?? undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} on ${social.label}`}
                  className={CONTACT_LINK_CLASSES}
                >
                  <SocialIcon name={social.key} className="size-4" />
                </a>
              </li>
            ))}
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
