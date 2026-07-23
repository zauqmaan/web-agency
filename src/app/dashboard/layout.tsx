// Auth lives one level down: src/app/dashboard/login (unguarded) and
// src/app/dashboard/(protected) (session check in its own layout). This file
// stays a plain passthrough so the login page never inherits an auth check
// that would redirect it to itself.
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
