'use client'

// /dashboard/forms inbox: newest-first (the query is sorted, not user-sortable —
// there's no reorder here), filter by type and read/unread, spam hidden behind
// its own toggle, an expandable row per submission for its dynamic JSONB data,
// mark read/unread, delete, and a client-side CSV export of whatever's
// currently visible. Deliberately not built on CrudList: there's no add/edit
// modal and no drag-to-reorder here, so that abstraction wouldn't fit — this
// is closer to an inbox than a content list.
import { useMemo, useState } from 'react'
import { ChevronRight, Mail, MailOpen, Trash2, Download } from 'lucide-react'
import Button from '@/components/ui/Button'
import Select from '@/components/ui/Select'
import Badge from '@/components/ui/Badge'
import Modal from '@/components/ui/Modal'
import { cn } from '@/lib/utils'
import { markFormSubmissionRead, deleteFormSubmission } from '@/lib/actions/formSubmissions'
import type { FormSubmission } from '@/types/database'

type TypeFilter = 'all' | 'contact' | 'booking'
type ReadFilter = 'all' | 'unread' | 'read'

function formatDate(value: string | null): string {
  if (!value) return '—'
  return new Date(value).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
}

/** A best-effort human label for a submission's dynamic JSONB `data` — prefers
 *  the common "name" field every template's forms happen to share, but never
 *  assumes it's there (CLAUDE.md §6, "handle empty data gracefully": a
 *  template with an unfamiliar field set still renders, just less specifically). */
function submissionTitle(submission: FormSubmission): string {
  const name = submission.data.name
  return typeof name === 'string' && name.trim() ? name.trim() : 'Submission'
}

function submissionSnippet(submission: FormSubmission): string | null {
  const candidate = submission.data.message ?? submission.data.notes
  return typeof candidate === 'string' && candidate.trim() ? candidate.trim() : null
}

function toCsvValue(value: unknown): string {
  const s = value == null ? '' : String(value)
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}

/** Exports exactly the rows currently passed in — i.e. whatever the active
 *  filters show, not the full inbox — since that's what someone clicking
 *  "Export" after filtering almost always means. */
function downloadCsv(rows: FormSubmission[]) {
  if (rows.length === 0) return

  const dataKeys = Array.from(new Set(rows.flatMap((row) => Object.keys(row.data))))
  const headers = ['created_at', 'form_type', 'is_read', 'is_spam', 'email_sent', ...dataKeys]
  const lines = [headers.join(',')]

  for (const row of rows) {
    const values = [
      row.created_at ?? '',
      row.form_type,
      row.is_read ? 'true' : 'false',
      row.is_spam ? 'true' : 'false',
      row.email_sent ? 'true' : 'false',
      ...dataKeys.map((key) => row.data[key]),
    ]
    lines.push(values.map(toCsvValue).join(','))
  }

  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `form-submissions-${new Date().toISOString().slice(0, 10)}.csv`
  link.click()
  URL.revokeObjectURL(url)
}

function SubmissionRow({
  submission,
  onDelete,
}: {
  submission: FormSubmission
  onDelete: () => void
}) {
  const [expanded, setExpanded] = useState(false)
  const [toggling, setToggling] = useState(false)
  const [rowError, setRowError] = useState<string | null>(null)

  async function handleToggleRead() {
    setToggling(true)
    setRowError(null)
    const result = await markFormSubmissionRead(submission.id, !submission.is_read)
    setToggling(false)
    if (!result.success) setRowError(result.error ?? 'Something went wrong.')
  }

  const snippet = submissionSnippet(submission)
  const dataEntries = Object.entries(submission.data)

  return (
    <li
      className={cn(
        'rounded-md border bg-white',
        submission.is_read ? 'border-slate-200' : 'border-slate-300'
      )}
    >
      <div className="flex items-start gap-3 px-4 py-3">
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          aria-label={expanded ? 'Collapse details' : 'Expand details'}
          className="mt-0.5 shrink-0 rounded text-slate-400 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
        >
          <ChevronRight className={cn('size-4 transition-transform', expanded && 'rotate-90')} />
        </button>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="min-w-0 flex-1 text-left"
        >
          <div className="flex flex-wrap items-center gap-2">
            {!submission.is_read ? (
              <span className="size-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            ) : null}
            <span
              className={cn(
                'truncate',
                submission.is_read ? 'font-medium text-slate-700' : 'font-semibold text-slate-900'
              )}
            >
              {submissionTitle(submission)}
            </span>
            <Badge variant="neutral" size="sm">
              {submission.form_type}
            </Badge>
            {submission.is_spam ? (
              <Badge variant="warning" size="sm">
                Spam
              </Badge>
            ) : null}
            {!submission.email_sent ? (
              <Badge variant="error" size="sm">
                Email not sent
              </Badge>
            ) : null}
          </div>
          <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span>{formatDate(submission.created_at)}</span>
            {snippet ? <span className="truncate">{snippet}</span> : null}
          </div>
        </button>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={handleToggleRead}
            disabled={toggling}
            aria-label={submission.is_read ? 'Mark as unread' : 'Mark as read'}
            title={submission.is_read ? 'Mark as unread' : 'Mark as read'}
            className="rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 disabled:opacity-50"
          >
            {submission.is_read ? <MailOpen className="size-4" /> : <Mail className="size-4" />}
          </button>
          <button
            type="button"
            onClick={onDelete}
            aria-label="Delete submission"
            title="Delete"
            className="rounded-md p-2 text-slate-500 hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
          >
            <Trash2 className="size-4" />
          </button>
        </div>
      </div>

      {rowError ? (
        <p role="alert" className="px-4 pb-2 text-xs text-red-600">
          {rowError}
        </p>
      ) : null}

      {expanded ? (
        <div className="border-t border-slate-100 bg-slate-50 px-4 py-3">
          {dataEntries.length === 0 ? (
            <p className="text-sm text-slate-500">No data recorded.</p>
          ) : (
            <dl className="grid gap-3 sm:grid-cols-2">
              {dataEntries.map(([key, value]) => (
                <div key={key}>
                  <dt className="text-xs font-medium tracking-wide text-slate-500 uppercase">
                    {key}
                  </dt>
                  <dd className="text-sm break-words text-slate-800">{String(value)}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      ) : null}
    </li>
  )
}

export default function FormSubmissions({ submissions }: { submissions: FormSubmission[] }) {
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all')
  const [readFilter, setReadFilter] = useState<ReadFilter>('all')
  const [showSpam, setShowSpam] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<FormSubmission | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  const spamCount = useMemo(() => submissions.filter((s) => s.is_spam).length, [submissions])

  const filtered = useMemo(() => {
    return submissions.filter((s) => {
      if (!showSpam && s.is_spam) return false
      if (typeFilter !== 'all' && s.form_type !== typeFilter) return false
      if (readFilter === 'unread' && s.is_read) return false
      if (readFilter === 'read' && !s.is_read) return false
      return true
    })
  }, [submissions, typeFilter, readFilter, showSpam])

  async function handleDeleteConfirm() {
    if (!deleteTarget) return
    setDeleting(true)
    setDeleteError(null)
    const result = await deleteFormSubmission(deleteTarget.id)
    setDeleting(false)
    if (!result.success) {
      setDeleteError(result.error ?? 'Something went wrong. Please try again.')
      return
    }
    setDeleteTarget(null)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <Select
            wrapperClassName="w-40"
            aria-label="Filter by type"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as TypeFilter)}
            options={[
              { value: 'all', label: 'All types' },
              { value: 'contact', label: 'Contact' },
              { value: 'booking', label: 'Booking' },
            ]}
          />
          <Select
            wrapperClassName="w-40"
            aria-label="Filter by read status"
            value={readFilter}
            onChange={(e) => setReadFilter(e.target.value as ReadFilter)}
            options={[
              { value: 'all', label: 'All' },
              { value: 'unread', label: 'Unread' },
              { value: 'read', label: 'Read' },
            ]}
          />
          <label className="flex items-center gap-2 text-sm text-slate-600">
            <input
              type="checkbox"
              className="size-4 rounded border-slate-300"
              checked={showSpam}
              onChange={(e) => setShowSpam(e.target.checked)}
            />
            Show spam{spamCount > 0 ? ` (${spamCount})` : ''}
          </label>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => downloadCsv(filtered)}
          disabled={filtered.length === 0}
        >
          <Download className="size-4" />
          Export CSV
        </Button>
      </div>

      {submissions.length === 0 ? (
        <p className="rounded-md border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          No submissions yet.
        </p>
      ) : filtered.length === 0 ? (
        <p className="rounded-md border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          No submissions match these filters.
        </p>
      ) : (
        <ul className="flex flex-col gap-2">
          {filtered.map((submission) => (
            <SubmissionRow
              key={submission.id}
              submission={submission}
              onDelete={() => setDeleteTarget(submission)}
            />
          ))}
        </ul>
      )}

      <Modal
        open={deleteTarget !== null}
        onClose={() => {
          if (deleting) return
          setDeleteTarget(null)
          setDeleteError(null)
        }}
        title="Delete submission?"
        description="This can't be undone."
        size="sm"
        closeOnBackdropClick={!deleting}
        footer={
          <>
            <Button variant="outline" onClick={() => setDeleteTarget(null)} disabled={deleting}>
              Cancel
            </Button>
            <Button
              className="bg-red-600 focus-visible:outline-red-600"
              loading={deleting}
              onClick={handleDeleteConfirm}
            >
              Delete
            </Button>
          </>
        }
      >
        {deleteError ? (
          <p role="alert" className="text-sm text-red-600">
            {deleteError}
          </p>
        ) : null}
      </Modal>
    </div>
  )
}
