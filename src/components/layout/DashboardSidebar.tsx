'use client'

// Dashboard chrome uses its own neutral admin palette (slate), never the
// client's brand tokens (bg-primary/etc.) — this must look the same across
// every deployment (CLAUDE.md §1, this component's task spec).
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Building2,
  Wrench,
  Quote,
  Users,
  Image as ImageIcon,
  FolderKanban,
  Newspaper,
  HelpCircle,
  GitCompare,
  Inbox,
  Search,
  Settings,
  Menu,
  X,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface NavItem {
  href: string
  label: string
  icon: LucideIcon
}

const NAV_ITEMS: NavItem[] = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/business', label: 'Business', icon: Building2 },
  { href: '/dashboard/services', label: 'Services', icon: Wrench },
  { href: '/dashboard/testimonials', label: 'Testimonials', icon: Quote },
  { href: '/dashboard/team', label: 'Team', icon: Users },
  { href: '/dashboard/gallery', label: 'Gallery', icon: ImageIcon },
  { href: '/dashboard/projects', label: 'Projects', icon: FolderKanban },
  { href: '/dashboard/blog', label: 'Blog', icon: Newspaper },
  { href: '/dashboard/faqs', label: 'FAQs', icon: HelpCircle },
  { href: '/dashboard/before-after', label: 'Before/After', icon: GitCompare },
  { href: '/dashboard/forms', label: 'Forms', icon: Inbox },
  { href: '/dashboard/seo', label: 'SEO', icon: Search },
  { href: '/dashboard/settings', label: 'Settings', icon: Settings },
]

/** Exact match for the dashboard home; prefix match everywhere else so a
 *  future nested route (e.g. /dashboard/services/new) still highlights. */
function isActiveHref(pathname: string, href: string) {
  return href === '/dashboard' ? pathname === '/dashboard' : pathname.startsWith(href)
}

function NavLinks({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return (
    <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4">
      {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
        const active = isActiveHref(pathname, href)
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
              active
                ? 'bg-slate-800 text-white'
                : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
            )}
          >
            <Icon className="size-4 shrink-0" />
            {label}
          </Link>
        )
      })}
    </nav>
  )
}

/**
 * Self-contained: owns its own mobile-drawer state so the top bar (a Server
 * Component in the protected layout) needs no knowledge of it. Static
 * `<aside>` from 1024px up (Tailwind's `lg`); an off-canvas drawer below it.
 */
export default function DashboardSidebar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed top-3 left-3 z-30 flex size-9 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 lg:hidden"
        aria-label="Open menu"
      >
        <Menu className="size-5" />
      </button>

      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col bg-slate-900 lg:flex">
        <div className="flex h-16 items-center px-5 text-sm font-semibold tracking-wide text-white">
          Dashboard
        </div>
        <NavLinks pathname={pathname} />
      </aside>

      {open ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute inset-y-0 left-0 flex w-64 flex-col bg-slate-900 shadow-xl">
            <div className="flex h-16 items-center justify-between px-5">
              <span className="text-sm font-semibold tracking-wide text-white">Dashboard</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex size-8 items-center justify-center rounded-md text-slate-300 hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                aria-label="Close menu"
              >
                <X className="size-5" />
              </button>
            </div>
            <NavLinks pathname={pathname} onNavigate={() => setOpen(false)} />
          </div>
        </div>
      ) : null}
    </>
  )
}
