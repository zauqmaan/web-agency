// Second, independent auth layer — proxy.ts (src/proxy.ts) is the first and
// this layout never assumes it already ran (CLAUDE.md §6). Route group,
// not a URL segment, so every page below still lives at /dashboard/*.
//
// Neutral admin palette (slate), not the client's brand tokens — the
// dashboard chrome must look the same on every deployment regardless of
// which colours a client picks.
import type { ReactNode } from 'react'
import { ExternalLink, LogOut } from 'lucide-react'
import { requireSessionProfile } from '@/lib/auth'
import { logout } from '@/lib/actions/auth'
import { getBusinessProfile } from '@/lib/supabase/server'
import DashboardSidebar from '@/components/layout/DashboardSidebar'

export default async function ProtectedDashboardLayout({
  children,
}: {
  children: ReactNode
}) {
  await requireSessionProfile('/dashboard')
  const business = await getBusinessProfile()

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <DashboardSidebar />

      <div className="lg:pl-64">
        <header className="flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white pl-16 pr-4 lg:pl-6">
          <span className="truncate text-sm font-medium text-slate-700">
            {business?.name ?? 'Dashboard'}
          </span>

          <div className="flex items-center gap-5">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-900"
            >
              <ExternalLink className="size-4" />
              View site
            </a>
            <form action={logout}>
              <button
                type="submit"
                className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-900"
              >
                <LogOut className="size-4" />
                Log out
              </button>
            </form>
          </div>
        </header>

        <main className="p-6">{children}</main>
      </div>
    </div>
  )
}
