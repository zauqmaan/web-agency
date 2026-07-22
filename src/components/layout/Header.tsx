import Image from 'next/image'
import Link from 'next/link'
import Button from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import HeaderShell from './HeaderShell'
import MobileMenu from './MobileMenu'
import type { Business } from '@/types/database'
import type { NavItem } from '@/types/template'

export type HeaderVariant = 'solid' | 'transparent'

export interface HeaderProps {
  /** Null when the database has no business row yet — the header still renders. */
  business: Business | null
  items: NavItem[]
  /**
   * 'solid'       — opaque from the start. Safe on every page.
   * 'transparent' — sits over a full-bleed hero and turns solid on scroll.
   *                 Only use it on pages whose first section is a dark image.
   */
  variant?: HeaderVariant
  className?: string
}

/**
 * Site header. Server Component — the scroll behaviour lives in HeaderShell and
 * the drawer in MobileMenu, so everything else here stays off the client bundle.
 */
export default function Header({ business, items, variant = 'solid', className }: HeaderProps) {
  const isTransparent = variant === 'transparent'
  const name = business?.name ?? 'Home'

  /* In the transparent variant the header sits on a hero image, so link colours
   * have to flip once it turns solid. group-data-* reads the data-scrolled
   * attribute HeaderShell sets. */
  const linkColor = isTransparent
    ? 'text-white group-data-[scrolled=true]:text-text'
    : 'text-text'

  const barClasses = cn(
    'w-full transition-colors duration-200',
    isTransparent
      ? // The gradient keeps white links legible over an unpredictable photo —
        // without it, contrast depends entirely on whatever the client uploaded.
        'bg-gradient-to-b from-black/50 to-transparent group-data-[scrolled=true]:bg-background group-data-[scrolled=true]:from-transparent group-data-[scrolled=true]:shadow-sm'
      : 'border-b border-text/10 bg-background',
    className
  )

  const content = (
    <div className={barClasses}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-20">
        <Link
          href="/"
          className={cn(
            'flex shrink-0 items-center gap-2 rounded-md font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current',
            linkColor
          )}
          aria-label={`${name} — home`}
        >
          {business?.logo_url ? (
            // Fixed box + object-contain: logo files arrive at whatever aspect
            // ratio the client uploaded, and this stops a tall one blowing out
            // the header height.
            <span className="relative block h-9 w-32 sm:h-10 sm:w-40">
              <Image
                src={business.logo_url}
                alt={name}
                fill
                sizes="(min-width: 640px) 160px, 128px"
                className="object-contain object-left"
                priority
              />
            </span>
          ) : (
            <span className="text-lg sm:text-xl">{name}</span>
          )}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {items
            .filter((item) => !item.highlight)
            .map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'rounded-md px-3 py-2 text-sm font-medium transition hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current',
                  linkColor
                )}
              >
                {item.label}
              </Link>
            ))}

          {items
            .filter((item) => item.highlight)
            .map((item) => (
              <Button key={item.href} href={item.href} size="sm" className="ml-2">
                {item.label}
              </Button>
            ))}
        </nav>

        <MobileMenu items={items} businessName={name} triggerClassName={linkColor} />
      </div>
    </div>
  )

  // The solid variant needs no scroll listener, so it skips the client wrapper
  // entirely rather than paying for state it never uses.
  if (!isTransparent) {
    return (
      <header className="sticky top-0 z-40">
        {content}
      </header>
    )
  }

  return <HeaderShell>{content}</HeaderShell>
}
