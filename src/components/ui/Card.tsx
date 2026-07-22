import { cn } from '@/lib/utils'

export type CardVariant = 'bordered' | 'elevated' | 'flat'
export type CardPadding = 'none' | 'sm' | 'md' | 'lg'

const variantClasses: Record<CardVariant, string> = {
  bordered: 'border border-text/15 bg-background',
  elevated: 'bg-background shadow-md',
  flat: 'bg-text/5',
}

const paddingClasses: Record<CardPadding, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}

export interface CardProps extends React.HTMLAttributes<HTMLElement> {
  variant?: CardVariant
  padding?: CardPadding
  /** Lift on hover. For cards that are themselves links or buttons — a static
   *  card that reacts to hover reads as clickable when it is not. */
  interactive?: boolean
  /** Render as <article>, <li>, … when the surrounding markup calls for it. */
  as?: 'div' | 'article' | 'li' | 'section'
}

export default function Card({
  variant = 'bordered',
  padding = 'md',
  interactive = false,
  as = 'div',
  className,
  children,
  ...props
}: CardProps) {
  // Widened to ElementType so the shared HTMLAttributes<HTMLElement> props type
  // does not have to narrow per tag — the `as` union already constrains it.
  const Component = as as React.ElementType

  return (
    <Component
      className={cn(
        'overflow-hidden rounded-lg',
        variantClasses[variant],
        paddingClasses[padding],
        interactive && 'transition hover:-translate-y-0.5 hover:shadow-lg',
        className
      )}
      {...props}
    >
      {children}
    </Component>
  )
}
