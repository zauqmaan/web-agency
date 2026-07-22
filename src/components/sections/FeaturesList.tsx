import {
  Award,
  BadgeCheck,
  Check,
  Clock,
  Heart,
  Leaf,
  Lock,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  ThumbsUp,
  Truck,
  Wallet,
  Wrench,
} from 'lucide-react'
import Card from '@/components/ui/Card'
import type { SectionProps } from '@/types/template'

/**
 * "Why choose us" list. Server Component.
 *
 * The icon column is a curated allowlist, not a lookup into lucide's ~6000
 * exports. Two reasons: a free-text name that misses would resolve to undefined
 * and render nothing at all, and shipping the whole icon set to satisfy a
 * dynamic lookup would defeat tree-shaking. Unknown or missing names fall back
 * to a check mark, so bad data degrades rather than blanking the row.
 *
 * Keep this list and the dashboard's icon picker in step.
 */
const featureIcons = {
  check: Check,
  shield: ShieldCheck,
  badge: BadgeCheck,
  award: Award,
  clock: Clock,
  phone: PhoneCall,
  wallet: Wallet,
  truck: Truck,
  wrench: Wrench,
  leaf: Leaf,
  heart: Heart,
  lock: Lock,
  sparkles: Sparkles,
  thumbsUp: ThumbsUp,
} as const

function FeatureIcon({ name }: { name: string | null }) {
  const key = name?.trim() as keyof typeof featureIcons | undefined
  const Icon = (key && featureIcons[key]) || featureIcons.check

  return (
    <span
      aria-hidden="true"
      className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"
    >
      <Icon className="size-5" />
    </span>
  )
}

export default function FeaturesList({ data, variant, label }: SectionProps) {
  const { features } = data

  if (features.length === 0) return null

  // 'cards' boxes each feature; anything else (including the default) uses the
  // lighter inline layout.
  const asCards = variant === 'cards'

  return (
    <section data-variant={variant} className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 md:py-20">
        <h2 className="mb-8 text-3xl font-bold text-balance text-text sm:text-4xl">
          {label ?? 'Why choose us'}
        </h2>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) =>
            asCards ? (
              <Card as="li" key={feature.id} variant="bordered" padding="md">
                <FeatureIcon name={feature.icon} />
                <h3 className="mt-4 font-semibold text-text">{feature.title}</h3>
                {feature.description ? (
                  <p className="mt-1.5 text-sm text-pretty text-text/70">{feature.description}</p>
                ) : null}
              </Card>
            ) : (
              <li key={feature.id} className="flex gap-4">
                <FeatureIcon name={feature.icon} />
                <div className="min-w-0">
                  <h3 className="font-semibold text-text">{feature.title}</h3>
                  {feature.description ? (
                    <p className="mt-1.5 text-sm text-pretty text-text/70">
                      {feature.description}
                    </p>
                  ) : null}
                </div>
              </li>
            )
          )}
        </ul>
      </div>
    </section>
  )
}
