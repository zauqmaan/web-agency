import type { SectionProps } from '@/types/template'

// TODO: implement. Add new looks as a `variant` — never a second component.
export default function FeaturesList({ variant, label }: SectionProps) {
  return (
    <section data-variant={variant}>
      <h2>{label ?? 'FeaturesList'}</h2>
    </section>
  )
}
