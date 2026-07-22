'use client'

// Public booking form. Like ContactForm, its fields come from the active
// template (forms.booking.fields) — so date/time/guests and the
// service/stylist selects appear only when that template's config asks for them.
// Add new looks as a `variant`, never a second component.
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

export default function BookingForm({ data, variant, label }: SectionProps) {
  // Safe: the id is validated at build time (next.config.ts), so a deployment
  // with a bad NEXT_PUBLIC_TEMPLATE_ID never builds, let alone renders this.
  const template = getActiveTemplate()
  const booking = template.forms.booking
  const fields = booking.fields
  const submitLabel = booking.label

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
    const result = await submitForm('booking', {
      ...values,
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

  // A template can turn booking off entirely (booking.enabled === false).
  if (!booking.enabled) {
    return (
      <section data-variant={variant} className="mx-auto w-full max-w-2xl px-4 py-12">
        {label ? <h2 className="mb-4 text-2xl font-semibold text-text">{label}</h2> : null}
        <p className="text-text/70">
          Online booking isn&apos;t available right now — please get in touch and we&apos;ll be
          glad to help.
        </p>
      </section>
    )
  }

  return (
    <section data-variant={variant} className="mx-auto w-full max-w-2xl px-4 py-12">
      {label ? <h2 className="mb-6 text-2xl font-semibold text-text">{label}</h2> : null}

      {submitted ? (
        <FormSuccess
          title="Request received"
          message="Thanks — we've received your booking request and will confirm the details with you shortly."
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
            {isSubmitting ? 'Sending…' : submitLabel}
          </Button>
        </form>
      )}
    </section>
  )
}
