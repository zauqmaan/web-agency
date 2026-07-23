import type { Metadata } from 'next'
import { getBusinessProfile } from '@/lib/supabase/server'
import Card from '@/components/ui/Card'
import LoginForm from './LoginForm'

// Dashboard auth surface — never indexed.
export const metadata: Metadata = { title: 'Login', robots: { index: false, follow: false } }

export default async function DashboardLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ returnTo?: string; error?: string }>
}) {
  const { returnTo, error } = await searchParams
  const business = await getBusinessProfile()

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <Card variant="bordered" padding="lg" className="w-full max-w-sm">
        <h1 className="mb-1 text-xl font-semibold text-text">
          {business?.name ?? 'Dashboard'}
        </h1>
        <p className="mb-6 text-sm text-text/70">Sign in to manage your site.</p>

        {error === 'no-profile' ? (
          <p role="alert" className="mb-4 text-sm text-red-600">
            No dashboard access is configured for that account.
          </p>
        ) : null}

        <LoginForm returnTo={returnTo} />
      </Card>
    </main>
  )
}
