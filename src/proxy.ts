// Next.js 16 renamed middleware.ts -> proxy.ts, exporting proxy() (Node
// runtime only, CLAUDE.md §7). First of two independent auth layers for the
// dashboard — src/app/dashboard/(protected)/layout.tsx is the second and
// does not trust this one alone.
import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request })

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

  // A misconfigured deployment fails loud downstream (every Supabase call in
  // the dashboard throws) rather than here — this proxy just can't check a
  // session it has no client for.
  if (!url || !key) return response

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll()
      },
      setAll(cookiesToSet) {
        for (const { name, value } of cookiesToSet) {
          request.cookies.set(name, value)
        }
        response = NextResponse.next({ request })
        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, options)
        }
      },
    },
  })

  // Refreshes the session cookie if needed — must not be removed.
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { pathname, search } = request.nextUrl
  const isLoginPage = pathname === '/dashboard/login'

  if (!user && !isLoginPage) {
    const loginUrl = new URL('/dashboard/login', request.url)
    loginUrl.searchParams.set('returnTo', pathname + search)
    return NextResponse.redirect(loginUrl)
  }

  if (user && isLoginPage) {
    const returnTo = request.nextUrl.searchParams.get('returnTo')
    return NextResponse.redirect(new URL(returnTo || '/dashboard', request.url))
  }

  return response
}

export const config = {
  matcher: ['/dashboard/:path*'],
}
