'use client'

// Mirrors ContactForm.tsx's pattern: RHF + zodResolver for instant feedback,
// the Server Action is the real gate (CLAUDE.md §4). Redirect happens here,
// client-side, since login() can't call next/navigation's redirect() itself
// (it throws NEXT_REDIRECT, which its try/catch would swallow).
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { login } from '@/lib/actions/auth'
import { loginSchema } from '@/lib/validation'

interface LoginValues {
  email: string
  password: string
}

export default function LoginForm({ returnTo }: { returnTo?: string }) {
  const router = useRouter()
  const { register, handleSubmit, setError, formState } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })
  const { errors, isSubmitting } = formState
  const [formError, setFormError] = useState<string | null>(null)

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null)
    const result = await login(values.email, values.password)

    if (result.success) {
      // returnTo is an attacker-controlled query param — only follow it if it
      // stays inside the dashboard (open-redirect guard).
      const target = returnTo && returnTo.startsWith('/dashboard') ? returnTo : '/dashboard'
      router.replace(target)
      router.refresh()
      return
    }

    if (result.fieldErrors) {
      for (const [field, message] of Object.entries(result.fieldErrors)) {
        setError(field as keyof LoginValues, { message })
      }
    }
    setFormError(result.error ?? 'Please check your details and try again.')
  })

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <Input
        label="Email"
        type="email"
        autoComplete="username"
        error={errors.email?.message}
        disabled={isSubmitting}
        {...register('email')}
      />
      <Input
        label="Password"
        type="password"
        autoComplete="current-password"
        error={errors.password?.message}
        disabled={isSubmitting}
        {...register('password')}
      />

      {formError ? (
        <p role="alert" className="text-sm text-red-600">
          {formError}
        </p>
      ) : null}

      <Button type="submit" loading={isSubmitting} fullWidth>
        {isSubmitting ? 'Signing in…' : 'Sign in'}
      </Button>
    </form>
  )
}
