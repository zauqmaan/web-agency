import Link from 'next/link'
import { Inbox, Wrench, Quote, Image as ImageIcon, type LucideIcon } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { cn } from '@/lib/utils'
import Badge from '@/components/ui/Badge'
import type { FormSubmission } from '@/types/database'

type DashboardSupabaseClient = Awaited<ReturnType<typeof createClient>>

/** Row count for a table, optionally filtered on one equality condition.
 *  Never throws — a failed count degrades to 0 rather than crashing the
 *  dashboard home page (CLAUDE.md §6). */
async function safeCount(
  supabase: DashboardSupabaseClient,
  table: 'services' | 'testimonials' | 'gallery' | 'form_submissions',
  eq?: readonly [string, unknown]
): Promise<number> {
  try {
    const query = supabase.from(table).select('*', { count: 'exact', head: true })
    const { count, error } = eq ? await query.eq(eq[0], eq[1]) : await query
    if (error) {
      console.error(`[dashboard] ${table} count failed:`, error.message)
      return 0
    }
    return count ?? 0
  } catch (err) {
    console.error(`[dashboard] ${table} count threw:`, err)
    return 0
  }
}

async function getRecentSubmissions(supabase: DashboardSupabaseClient): Promise<FormSubmission[]> {
  try {
    const { data, error } = await supabase
      .from('form_submissions')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(5)
    if (error) {
      console.error('[dashboard] recent submissions failed:', error.message)
      return []
    }
    return (data as FormSubmission[]) ?? []
  } catch (err) {
    console.error('[dashboard] recent submissions threw:', err)
    return []
  }
}

export default async function DashboardHomePage() {
  const supabase = await createClient()

  const [unread, services, testimonials, gallery, recent] = await Promise.all([
    safeCount(supabase, 'form_submissions', ['is_read', false] as const),
    safeCount(supabase, 'services'),
    safeCount(supabase, 'testimonials'),
    safeCount(supabase, 'gallery'),
    getRecentSubmissions(supabase),
  ])

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-500">An overview of your site&apos;s activity.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Unread submissions"
          value={unread}
          icon={Inbox}
          href="/dashboard/forms"
          tone={unread > 0 ? 'warning' : 'neutral'}
        />
        <StatCard label="Services" value={services} icon={Wrench} href="/dashboard/services" />
        <StatCard
          label="Testimonials"
          value={testimonials}
          icon={Quote}
          href="/dashboard/testimonials"
        />
        <StatCard
          label="Gallery items"
          value={gallery}
          icon={ImageIcon}
          href="/dashboard/gallery"
        />
      </div>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Recent submissions</h2>
          <Link
            href="/dashboard/forms"
            className="text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            View all
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
            No submissions yet.
          </div>
        ) : (
          <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
            <ul className="divide-y divide-slate-200">
              {recent.map((submission) => {
                const data = submission.data as Record<string, unknown>
                const name = typeof data?.name === 'string' ? data.name : 'Unknown'
                const email = typeof data?.email === 'string' ? data.email : null

                return (
                  <li key={submission.id} className="flex items-center justify-between gap-4 px-4 py-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-900">{name}</p>
                      <p className="truncate text-xs text-slate-500">{email ?? '—'}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <Badge variant="neutral" size="sm">
                        {submission.form_type}
                      </Badge>
                      {!submission.is_read ? (
                        <Badge variant="warning" size="sm">
                          Unread
                        </Badge>
                      ) : null}
                      <span className="text-xs text-slate-400">
                        {submission.created_at
                          ? new Date(submission.created_at).toLocaleDateString()
                          : '—'}
                      </span>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        )}
      </section>
    </div>
  )
}

function StatCard({
  label,
  value,
  icon: Icon,
  href,
  tone = 'neutral',
}: {
  label: string
  value: number
  icon: LucideIcon
  href: string
  tone?: 'neutral' | 'warning'
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-4 rounded-lg border border-slate-200 bg-white p-4 transition hover:border-slate-300 hover:shadow-sm"
    >
      <span
        className={cn(
          'flex size-10 shrink-0 items-center justify-center rounded-full',
          tone === 'warning' && value > 0
            ? 'bg-amber-100 text-amber-700'
            : 'bg-slate-100 text-slate-600'
        )}
      >
        <Icon className="size-5" />
      </span>
      <div>
        <p className="text-2xl font-semibold text-slate-900">{value}</p>
        <p className="text-sm text-slate-500">{label}</p>
      </div>
    </Link>
  )
}
