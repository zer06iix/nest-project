'use client'

import { useEffect, type ReactNode } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { useAuth, type UserRole } from '@/lib/auth'

/**
 * Central route protection.
 * - Not signed in  -> redirects to the login page (remembering where the user was going).
 * - Wrong role     -> renders `unauthorizedFallback`.
 */
export function AuthGuard({
  roles,
  children,
  redirectTo = '/login',
  loadingFallback,
  unauthorizedFallback = null,
}: {
  roles?: UserRole[]
  children: ReactNode
  redirectTo?: string
  loadingFallback?: ReactNode
  unauthorizedFallback?: ReactNode
}) {
  const { user, loading } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (!loading && !user) {
      router.replace(`${redirectTo}?next=${encodeURIComponent(pathname)}`)
    }
  }, [loading, user, router, redirectTo, pathname])

  if (loading || !user) {
    return (
      loadingFallback ?? (
        <main className='container section'>
          <p className='text-sm text-slate-500'>در حال بررسی دسترسی...</p>
        </main>
      )
    )
  }

  if (roles && !roles.includes(user.role)) return <>{unauthorizedFallback}</>

  return <>{children}</>
}
