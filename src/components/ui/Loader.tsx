import { cn } from '@/lib/utils'

export type LoaderSize = 'sm' | 'md' | 'lg'

const sizeClasses: Record<LoaderSize, string> = {
  sm: 'size-4 border-2',
  md: 'size-6 border-2',
  lg: 'size-10 border-[3px]',
}

export interface LoaderProps {
  size?: LoaderSize
  className?: string
  /** Announced to screen readers. Pass null inside a control that already
   *  reports its own busy state (a loading Button), so it is not read twice. */
  label?: string | null
}

/**
 * Spinner. Borders use `currentColor` with one side transparent, so it inherits
 * whatever text colour it sits in and needs no brand token of its own.
 */
export default function Loader({ size = 'md', className, label = 'Loading' }: LoaderProps) {
  return (
    <span
      role={label ? 'status' : undefined}
      aria-hidden={label ? undefined : true}
      className={cn('inline-flex items-center justify-center', className)}
    >
      <span
        className={cn(
          'inline-block animate-spin rounded-full border-current border-r-transparent',
          sizeClasses[size]
        )}
      />
      {label ? <span className="sr-only">{label}</span> : null}
    </span>
  )
}
