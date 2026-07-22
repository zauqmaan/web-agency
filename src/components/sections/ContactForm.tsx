'use client'

// Public contact form. Fields are driven by the active template's
// forms.contact.fields, validated with the shared Zod schema on both the client
// (this component, for instant feedback) and the server (submitForm, which is
// the real gate — CLAUDE.md §4). Add new looks as a `variant`, never a second
// component.
import { useMemo, useState } from 'react'
import { useForm, type FieldValues } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import Button from '@/components/ui/Button'
import { submitForm } from '@/lib/actions/forms'
import { getActiveTemplate } from '@/templates'
import { buildSchema, HONEYPOT_FIELD, TIMESTAMP_FIELD } from '@/lib/validation'
import type { SectionProps } from '@/types/template'
import {
  FieldControl,
  FormSuccess,
  HoneypotField,
  isWideField,
  useRenderTimestamp,
} from './formSupport'

export default function ContactForm({ data, variant, label }: SectionProps) {
  // Safe: the id is validated at build time (next.config.ts), so a deployment
  // with a bad NEXT_PUBLIC_TEMPLATE_ID never builds, let alone renders this.
  const template = getActiveTemplate()
  const fields = template.forms.contact.fields

  const schema = useMemo(() => buildSchema(fields), [fields])
  const defaultValues = useMemo<FieldValues>(
    () => ({ ...Object.fromEntries(fields.map((f) => [f, ''])), [HONEYPOT_FIELD]: '' }),
    [fields]
  )

  const { register, handleSubmit, setError, getValues, formState } = useForm<FieldValues>({
    resolver: zodResolver(schema),
    defaultValues,
  })
  const { errors, isSubmitting } = formState

  const [submitted, setSubmitted] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)
  const startedAt = useRenderTimestamp()

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null)
    const result = await submitForm('contact', {
      ...values,
      // The honeypot is stripped from `values` by the schema, so read it raw.
      [HONEYPOT_FIELD]: getValues(HONEYPOT_FIELD) ?? '',
      [TIMESTAMP_FIELD]: startedAt.current,
    })

    if (result.success) {
      setSubmitted(true)
      return
    }
    if (result.fieldErrors) {
      for (const [field, message] of Object.entries(result.fieldErrors)) {
        setError(field, { message })
      }
    }
    setFormError(result.error ?? 'Please check the form and try again.')
  })

  return (
    <section data-variant={variant} className="mx-auto w-full max-w-2xl px-4 py-12">
      {label ? <h2 className="mb-6 text-2xl font-semibold text-text">{label}</h2> : null}

      {submitted ? (
        <FormSuccess
          title="Message sent"
          message="Thanks for getting in touch — we'll get back to you as soon as we can."
        />
      ) : (
        <form onSubmit={onSubmit} noValidate className="relative flex flex-col gap-5">
          <HoneypotField registration={register(HONEYPOT_FIELD)} />

          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map((field) => (
              <div key={field} className={isWideField(field) ? 'sm:col-span-2' : undefined}>
                <FieldControl
                  field={field}
                  registration={register(field)}
                  error={errors[field]?.message as string | undefined}
                  disabled={isSubmitting}
                  data={data}
                />
              </div>
            ))}
          </div>

          {formError ? (
            <p role="alert" className="text-sm text-red-600">
              {formError}
            </p>
          ) : null}

          <Button type="submit" loading={isSubmitting} fullWidth>
            {isSubmitting ? 'Sending…' : 'Send message'}
          </Button>
        </form>
      )}
    </section>
  )
}
