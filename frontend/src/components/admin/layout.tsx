'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { DirectionProvider } from '@base-ui/react/direction-provider'
import { toast } from 'sonner'
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'
import { Sidebar } from '@/components/ui/sidebar'
import { TooltipProvider } from '@/components/ui/tooltip'
import { AdminSidebarPanel } from './sidebar-nav'
import { AdminHeader } from './header'
import { useAuth } from '@/lib/auth'
import { adminUser } from '@/lib/admin-data'
import type { AdminRole } from '@/lib/admin-data'
import { adminNavGroups, adminSettingsItem } from '@/lib/admin-nav'
import { ENTITY_SECTIONS } from './crud/entity-sections'

interface AdminFrameProps {
  title: string
  children: React.ReactNode
}

const SIDEBAR_STORAGE_KEY = 'admin_sidebar_collapsed'

const sidebarListeners = new Set<() => void>()
let demoToastShown = false

function getSidebarCollapsedSnapshot(): boolean {
  if (typeof window === 'undefined') return false
  try {
    return window.localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

function subscribeSidebarCollapsed(callback: () => void) {
  sidebarListeners.add(callback)
  return () => {
    sidebarListeners.delete(callback)
  }
}

function toggleSidebarCollapsed() {
  if (typeof window === 'undefined') return
  const next = !getSidebarCollapsedSnapshot()
  try {
    window.localStorage.setItem(SIDEBAR_STORAGE_KEY, String(next))
  } catch {
    // storage unavailable
  }
  sidebarListeners.forEach(cb => cb())
}

type AdminPageTitleRegistration = (pathname: string, title: string) => void

const AdminPageTitleContext = createContext<AdminPageTitleRegistration | null>(null)

const ROUTE_TITLE_OVERRIDES: Record<string, string> = {
  analytics: 'گزارش‌های تحلیلی',
  'audit-logs': 'گزارش فعالیت مدیران',
  settings: 'تنظیمات عمومی',
  'price-history': 'تاریخچه قیمت',
  financial: 'گزارش‌های مالی',
  'seller-applications': 'درخواست‌های فروشندگی',
  login: 'بررسی دسترسی',
}

function getAdminRouteTitle(pathname: string): string {
  const normalizedPath = pathname.replace(/\/+$/, '') || '/admin'
  if (normalizedPath === '/admin') return 'نمای کلی'

  const section = normalizedPath.split('/')[2]
  if (!section) return 'نمای کلی'

  const override = ROUTE_TITLE_OVERRIDES[section]
  if (override) return override

  const entityTitle = ENTITY_SECTIONS[section]?.[1]
  if (entityTitle) return entityTitle

  const navItem = [...adminNavGroups.flatMap(group => group.items), adminSettingsItem].find(
    item => item.href === normalizedPath
  )

  return navItem?.label ?? 'پنل مدیریت'
}

/**
 * Existing page components keep their AdminFrame wrapper, but it no longer owns
 * the shell. It only reports the title to the persistent /admin layout.
 */
export function AdminFrame({ title, children }: AdminFrameProps) {
  const pathname = usePathname()
  const registerPageTitle = useContext(AdminPageTitleContext)

  useEffect(() => {
    registerPageTitle?.(pathname, title)
  }, [pathname, registerPageTitle, title])

  return <>{children}</>
}

/** Persistent admin shell. It is mounted by src/app/admin/layout.tsx. */
export function AdminLayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [registeredPageTitle, setRegisteredPageTitle] = useState<{
    pathname: string
    title: string
  } | null>(null)
  const registerPageTitle = useCallback<AdminPageTitleRegistration>((pagePathname, pageTitle) => {
    setRegisteredPageTitle(current => {
      if (current?.pathname === pagePathname && current.title === pageTitle) return current
      return { pathname: pagePathname, title: pageTitle }
    })
  }, [])
  const title =
    registeredPageTitle?.pathname === pathname
      ? registeredPageTitle.title
      : getAdminRouteTitle(pathname)
  const router = useRouter()
  const collapsed = useSyncExternalStore(
    subscribeSidebarCollapsed,
    getSidebarCollapsedSnapshot,
    () => false
  )
  const [mobile, setMobile] = useState(false)
  // Transitions stay off until after the first paint, so a saved "collapsed"
  // state is applied instantly instead of animating on every page load.
  const [animate, setAnimate] = useState(false)
  const { user, logout } = useAuth()

  // Admin sub-roles come from JWT when backend includes them. Until then every
  // admin falls back to the base "admin" permission set (not super_admin).
  const role: AdminRole =
    user?.role === 'admin' ? (user.adminRole ?? 'admin') : 'admin'
  const isDemo = user?.isDemo === true

  useEffect(() => {
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => setAnimate(true))
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    setMobile(false)
  }, [pathname])

  // Ctrl/Cmd + B toggles the sidebar (ignored while typing)
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'b') return
      const target = event.target as HTMLElement | null
      if (
        target &&
        (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
      ) {
        return
      }
      event.preventDefault()
      toggleSidebarCollapsed()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (isDemo && !demoToastShown) {
      demoToastShown = true
      toast.warning('حالت نمایشی فعال است', {
        id: 'admin-demo-mode',
        description: 'همهٔ داده‌ها «نمونه» هستند و امکان ثبت یا تغییر اطلاعات وجود ندارد.',
      })
    }
  }, [isDemo])

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  return (
    <AdminPageTitleContext.Provider value={registerPageTitle}>
      <DirectionProvider direction='rtl'>
        <TooltipProvider>
          <div className='admin-layout flex h-dvh overflow-hidden bg-[#faf6f4] text-[#241d20]'>
            {/* Mobile drawer: always the full, expanded sidebar */}
            <Sheet
              open={mobile}
              onOpenChange={open => setMobile(open)}
            >
              <SheetContent
                bare
                className='w-[280px] max-w-[85vw] lg:hidden'
              >
                <SheetTitle className='sr-only'>منوی مدیریت</SheetTitle>
                <div className='group/sidebar flex h-full flex-col'>
                  <AdminSidebarPanel
                    collapsed={false}
                    role={role}
                    onNavigate={() => setMobile(false)}
                  />
                </div>
              </SheetContent>
            </Sheet>
  
            {/* Desktop sidebar: first flex child, so in RTL it sits on the right edge */}
            <Sidebar
              collapsed={collapsed}
              animate={animate}
            >
              <AdminSidebarPanel
                collapsed={collapsed}
                role={role}
              />
            </Sidebar>
  
            <div className='flex min-w-0 flex-1 flex-col overflow-hidden'>
              <AdminHeader
                title={title}
                collapsed={collapsed}
                onMenu={() => setMobile(prev => !prev)}
                onToggleSidebar={toggleSidebarCollapsed}
                adminName={user?.fullName ?? adminUser.name}
                role={role}
                onLogout={handleLogout}
              />
              <main
                dir='ltr'
                className='admin-scroll flex-1 overflow-y-auto overflow-x-hidden bg-[#faf6f4] text-[#241d20]'
              >
                <div
                  dir='rtl'
                  className='min-h-full'
                >
                  {children}
                </div>
              </main>
            </div>
          </div>
        </TooltipProvider>
      </DirectionProvider>
    </AdminPageTitleContext.Provider>
  )
}
