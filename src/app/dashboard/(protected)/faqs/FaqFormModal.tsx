'use client'

// Add/edit form for one FAQ, in a Modal. Mirrors
// dashboard/services/ServiceFormModal.tsx's pattern (RHF + zodResolver for
// instant feedback, the Server Action is the real gate — CLAUDE.md §4).
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import type { z } from 'zod'
import Modal from '@/components/ui/Modal'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import Button from '@/components/ui/Button'
import { createFaq, updateFaq } from '@/lib/actions/faqs'
import { faqSchema } from '@/lib/validation'
import type { Faq } from '@/types/database'

type FaqFormValues = z.infer<typeof faqSchema>

export default function FaqFormModal({
  faq,
  onClose,
}: {
  /** null creates a new FAQ; otherwise the row being edited. */
  faq: Faq | null
  onClose: () => void
}) {
  const isEditing = faq !== null

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FaqFormValues>({
    resolver: zodResolver(faqSchema),
    defaultValues: {
      question: faq?.question ?? '',
      answer: faq?.answer ?? '',
    },
  })

  const [banner, setBanner] = useState<string | null>(null)

  const onSubmit = handleSubmit(async (values) => {
    setBanner(null)
    const result = isEditing ? await updateFaq(faq.id, values) : await createFaq(values)

    if (result.success) {
      onClose()
      return
    }
    if (result.fieldErrors) {
      for (const [field, message] of Object.entries(result.fieldErrors)) {
        setError(field as keyof FaqFormValues, { message })
      }
    }
    setBanner(result.error ?? 'Please check the form and try again.')
  })

  return (
    <Modal open onClose={onClose} title={isEditing ? 'Edit FAQ' : 'Add FAQ'} size="md">
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
        <Input label="Question" required error={errors.question?.message} {...register('question')} />
        <Textarea
          label="Answer"
          required
          rows={5}
          error={errors.answer?.message}
          {...register('answer')}
        />

        {banner ? (
          <p role="alert" className="text-sm text-red-600">
            {banner}
          </p>
        ) : null}

        <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
          <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button type="submit" loading={isSubmitting}>
            {isSubmitting ? 'Saving…' : isEditing ? 'Save changes' : 'Add FAQ'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
