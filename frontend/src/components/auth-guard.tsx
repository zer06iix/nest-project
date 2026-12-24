'use client'

import { useEffect, type ReactNode } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { Role, hasRole } from '@rookteen/shared'
import { useAuth } from '@/lib/auth'

export function AuthGuard({
  roles,
  children,
  redirectTo = '/login',
  loadingFallback,
  unauthorizedFallback = null,
}: {
  roles?: Role[]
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

  if (roles && roles.length > 0) {
    if (!hasRole(user.role, roles)) return <>{unauthorizedFallback}</>
  }

  return <>{children}</>
}
