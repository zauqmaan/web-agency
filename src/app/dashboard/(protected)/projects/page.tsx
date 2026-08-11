import type { Metadata } from 'next'
import { getAllProjects, getAllServices } from '@/lib/supabase/server'
import ProjectsManager from './ProjectsManager'

export const metadata: Metadata = { title: 'Projects', robots: { index: false, follow: false } }

export default async function DashboardProjectsPage() {
  // Services come along for the form's "Services used" picker — one round trip
  // for the page rather than one per modal open.
  const [projects, services] = await Promise.all([getAllProjects(), getAllServices()])

  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold text-slate-900">Projects</h1>
      <ProjectsManager projects={projects} services={services} />
    </div>
  )
}
