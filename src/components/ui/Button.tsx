import Link from 'next/link'
import { cn } from '@/lib/utils'
import Loader from './Loader'

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

/* Filled variants assume the brand colour is dark enough for white text. That
 * holds for every palette in src/templates/; the dashboard colour picker is
 * what enforces it for client-chosen colours (CLAUDE.md §5).
 *
 * Hover darkens via opacity rather than a computed shade — brand colours are
 * arbitrary runtime CSS variables, so there is no build-time -600/-700 step to
 * reach for. */
const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-white hover:opacity-90 focus-visible:outline-primary',
  secondary: 'bg-secondary text-white hover:opacity-90 focus-visible:outline-secondary',
  outline:
    'border-2 border-primary text-primary hover:bg-primary hover:text-white focus-visible:outline-primary',
  ghost: 'text-primary hover:bg-primary/10 focus-visible:outline-primary',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 gap-1.5 px-3 text-sm',
  md: 'h-11 gap-2 px-5 text-base',
  lg: 'h-13 gap-2.5 px-7 text-lg',
}

const loaderSize: Record<ButtonSize, LoaderSizeForButton> = { sm: 'sm', md: 'sm', lg: 'md' }
type LoaderSizeForButton = 'sm' | 'md'

const baseClasses =
  'inline-flex items-center justify-center rounded-md font-medium transition ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 ' +
  'disabled:pointer-events-none disabled:opacity-50'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  /** Shows a spinner and blocks interaction. Implies disabled. */
  loading?: boolean
  fullWidth?: boolean
  /** Present ⇒ renders a next/link anchor instead of a button, styled the same. */
  href?: string
  /** Opens in a new tab with rel="noopener noreferrer". For links that leave
   *  the site — a maps link, a social profile — where same-tab navigation would
   *  lose the visitor's place. Renders a plain anchor: next/link's prefetching
   *  and client routing do nothing for an external URL. */
  external?: boolean
}

/**
 * Button, or a link that looks like one.
 *
 * Deliberately not a Client Component — it holds no state. A parent passing
 * onClick is itself a Client Component, which keeps the boundary as low as
 * possible (CLAUDE.md §6).
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  href,
  external = false,
  className,
  children,
  disabled,
  type = 'button',
  onClick,
  ...props
}: ButtonProps) {
  const isInert = disabled || loading

  const classes = cn(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    fullWidth && 'w-full',
    className
  )

  const content = (
    <>
      {loading ? <Loader size={loaderSize[size]} label={null} /> : null}
      {children}
    </>
  )

  if (href) {
    // An <a> without href is neither focusable nor announced as a control, so a
    // disabled link renders as a real disabled <button> instead of a dead anchor.
    if (isInert) {
      return (
        <button type="button" className={classes} disabled aria-busy={loading || undefined}>
          {content}
        </button>
      )
    }

    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          // noreferrer as well as noopener: without it the destination can read
          // the referring URL, which is needless leakage from a client's site.
          rel="noopener noreferrer"
          className={classes}
          onClick={onClick as React.MouseEventHandler<HTMLAnchorElement> | undefined}
        >
          {content}
        </a>
      )
    }

    return (
      // onClick is forwarded explicitly rather than spread: the rest of
      // ButtonHTMLAttributes does not belong on an anchor. Callers do pass it —
      // MobileMenu closes the drawer when the CTA link is tapped — and silently
      // dropping it would be a confusing dead handler.
      <Link
        href={href}
        className={classes}
        onClick={onClick as React.MouseEventHandler<HTMLAnchorElement> | undefined}
      >
        {content}
      </Link>
    )
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={isInert}
      aria-busy={loading || undefined}
      onClick={onClick}
      {...props}
    >
      {content}
    </button>
  )
}
