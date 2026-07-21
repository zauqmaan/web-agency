// TODO: DELETE BEFORE LAUNCH.
// Temporary connection smoke test. Confirms env vars, schema, RLS public-read
// policies and seed data all line up. Remove once the real home page renders
// from getBusinessData().
import type { Metadata } from 'next'
import { getBusinessData } from '@/lib/supabase/server'

export const metadata: Metadata = {
  title: 'DB connection test',
  robots: { index: false, follow: false },
}

export default async function TestDbPage() {
  const { business, services } = await getBusinessData()

  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', padding: '2rem', lineHeight: 1.6 }}>
      <h1>Supabase connection test</h1>

      {business ? (
        <>
          <p>
            <strong>Business:</strong> {business.name}
          </p>
          <p>
            <strong>Services:</strong> {services.length}
          </p>

          {services.length > 0 ? (
            <>
              <p>
                <strong>First 3 services:</strong>
              </p>
              <ol>
                {services.slice(0, 3).map((service) => (
                  <li key={service.id}>{service.title}</li>
                ))}
              </ol>
            </>
          ) : (
            <p>
              Connected, but the services table is empty. Run
              {' '}<code>supabase/seed/restaurant.sql</code>.
            </p>
          )}
        </>
      ) : (
        <div>
          <p>
            <strong>No business row found.</strong> The query returned nothing, which
            means one of:
          </p>
          <ul>
            <li>
              <code>.env.local</code> is missing or has the wrong Supabase URL / publishable key
            </li>
            <li>
              <code>supabase/schema.sql</code> has not been run against the project
            </li>
            <li>
              <code>supabase/policies.sql</code> has not been run, so RLS is blocking the anon read
            </li>
            <li>
              <code>supabase/seed/restaurant.sql</code> has not been run, so there is no data
            </li>
          </ul>
          <p>Check the server console — the specific query error is logged there.</p>
        </div>
      )}
    </main>
  )
}
