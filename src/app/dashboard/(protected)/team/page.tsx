import type { Metadata } from 'next'
import { getAllTeam } from '@/lib/supabase/server'
import TeamManager from './TeamManager'

export const metadata: Metadata = { title: 'Team', robots: { index: false, follow: false } }

export default async function DashboardTeamPage() {
  const team = await getAllTeam()

  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold text-slate-900">Team</h1>
      <TeamManager team={team} />
    </div>
  )
}
