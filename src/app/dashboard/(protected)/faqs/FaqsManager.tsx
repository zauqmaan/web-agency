'use client'

// Thin wrapper around the shared CrudList (CLAUDE.md §4) — see
// dashboard/services/ServicesManager.tsx for the pattern this follows.
import { useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import CrudList from '@/components/dashboard/CrudList'
import FaqFormModal from './FaqFormModal'
import { deleteFaq, reorderFaqs } from '@/lib/actions/faqs'
import type { Faq } from '@/types/database'

function FaqRow({ faq, onEdit, onDelete }: { faq: Faq; onEdit: () => void; onDelete: () => void }) {
  return (
    <div className="flex w-full items-center gap-3">
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium text-slate-900">{faq.question}</p>
        <p className="mt-0.5 truncate text-sm text-slate-500">{faq.answer}</p>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={onEdit}
          aria-label={`Edit "${faq.question}"`}
          className="rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
        >
          <Pencil className="size-4" />
        </button>
        <button
          type="button"
          onClick={onDelete}
          aria-label={`Delete "${faq.question}"`}
          className="rounded-md p-2 text-slate-500 hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
        >
          <Trash2 className="size-4" />
        </button>
      </div>
    </div>
  )
}

export default function FaqsManager({ faqs }: { faqs: Faq[] }) {
  const [formTarget, setFormTarget] = useState<Faq | 'new' | null>(null)

  async function handleReorder(orderedIds: string[]) {
    const result = await reorderFaqs(orderedIds)
    if (!result.success) throw new Error(result.error ?? "Couldn't save the new order.")
  }

  return (
    <>
      <CrudList
        items={faqs}
        renderRow={(faq, { onDelete }) => (
          <FaqRow faq={faq} onEdit={() => setFormTarget(faq)} onDelete={onDelete} />
        )}
        onReorder={handleReorder}
        onDelete={(faq) => deleteFaq(faq.id)}
        deleteTitle="Delete FAQ?"
        getDeleteDescription={(faq) => `"${faq.question}" will be permanently removed.`}
        onAdd={() => setFormTarget('new')}
        addLabel="Add FAQ"
        emptyMessage="No FAQs yet. Add your first one to get started."
        noMatchMessage="No FAQs match your search."
        search={{
          placeholder: 'Search FAQs…',
          predicate: (faq, query) => {
            const q = query.toLowerCase()
            return faq.question.toLowerCase().includes(q) || faq.answer.toLowerCase().includes(q)
          },
        }}
      />

      {formTarget ? (
        <FaqFormModal faq={formTarget === 'new' ? null : formTarget} onClose={() => setFormTarget(null)} />
      ) : null}
    </>
  )
}
