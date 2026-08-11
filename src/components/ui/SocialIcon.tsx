/**
 * The social networks the template knows how to render, in one place.
 *
 * lucide-react v1 removed every brand icon — importing { Linkedin } from it
 * yields undefined and renders nothing — so these are inlined as single-path
 * 24x24 glyphs using currentColor, inheriting link colour like any icon.
 *
 * Shared rather than per-consumer: the same six links hang off both the
 * business row (Footer) and each team row (TeamGrid), and the LinkedIn path
 * was already duplicated across the two before this existed. Adding a network
 * means adding it here, adding the column to both tables, and nothing else.
 *
 * Server Component — nothing here is interactive.
 */

const socialIcons = {
  facebook: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z',
  instagram:
    'M12 2c2.7 0 3.1 0 4.1.06 1 .05 1.7.2 2.3.44a4.6 4.6 0 0 1 1.7 1.1 4.6 4.6 0 0 1 1.1 1.7c.24.6.4 1.3.44 2.3.05 1 .06 1.4.06 4.1s0 3.1-.06 4.1c-.05 1-.2 1.7-.44 2.3a4.9 4.9 0 0 1-2.8 2.8c-.6.24-1.3.4-2.3.44-1 .05-1.4.06-4.1.06s-3.1 0-4.1-.06c-1-.05-1.7-.2-2.3-.44a4.9 4.9 0 0 1-2.8-2.8c-.24-.6-.4-1.3-.44-2.3C2.01 15.1 2 14.7 2 12s0-3.1.06-4.1c.05-1 .2-1.7.44-2.3a4.9 4.9 0 0 1 2.8-2.8c.6-.24 1.3-.4 2.3-.44C8.9 2.01 9.3 2 12 2m0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10m0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6m5.5-3.2a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4',
  twitter:
    'M18.9 2H22l-7 8 8.2 12h-6.4l-5-7.3L6 22H2.9l7.5-8.6L2.5 2H9l4.5 6.7zm-1.1 18h1.7L7.3 3.8H5.4z',
  linkedin:
    'M6.9 8.5v12H3V8.5zM4.9 2.5a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 0 1 0-4.6M21 13.7v6.8h-3.9v-6.3c0-1.6-.6-2.6-2-2.6-1.1 0-1.7.7-2 1.4-.1.3-.1.6-.1 1v6.5H9.2s.05-10.9 0-12h3.9v1.7a3.9 3.9 0 0 1 3.5-1.9c2.5 0 4.4 1.7 4.4 5.4',
  youtube:
    'M23 7.5a3 3 0 0 0-2.1-2.1C19 4.9 12 4.9 12 4.9s-7 0-8.9.5A3 3 0 0 0 1 7.5C.5 9.4.5 12 .5 12s0 2.6.5 4.5a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-4.5.5-4.5s0-2.6-.5-4.5M9.8 15.4V8.6l5.8 3.4z',
  tiktok:
    'M16.6 2h-3.3v13.4a2.7 2.7 0 1 1-2.7-2.7c.3 0 .5 0 .8.1V9.4a6 6 0 1 0 5.2 6V8.9a6.8 6.8 0 0 0 4 1.3V6.9a3.9 3.9 0 0 1-4-4.9',
} as const

export type SocialKey = keyof typeof socialIcons

/** The column name each network uses. Identical on `business` and `team`, so
 *  a consumer can index either row with it without any generics. */
export type SocialColumn =
  | 'facebook_url'
  | 'instagram_url'
  | 'twitter_url'
  | 'linkedin_url'
  | 'youtube_url'
  | 'tiktok_url'

/**
 * Render order, and the label screen readers get. Consumers walk this list and
 * skip any column that is empty — a row of dead social icons looks worse than
 * none (CLAUDE.md §6).
 */
export const SOCIAL_FIELDS: { key: SocialKey; label: string; column: SocialColumn }[] = [
  { key: 'facebook', label: 'Facebook', column: 'facebook_url' },
  { key: 'instagram', label: 'Instagram', column: 'instagram_url' },
  { key: 'twitter', label: 'X (Twitter)', column: 'twitter_url' },
  { key: 'linkedin', label: 'LinkedIn', column: 'linkedin_url' },
  { key: 'youtube', label: 'YouTube', column: 'youtube_url' },
  { key: 'tiktok', label: 'TikTok', column: 'tiktok_url' },
]

export default function SocialIcon({
  name,
  className = 'size-5',
}: {
  name: SocialKey
  className?: string
}) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d={socialIcons[name]} />
    </svg>
  )
}
