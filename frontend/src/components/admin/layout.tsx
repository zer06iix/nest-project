'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { DirectionProvider } from '@base-ui/react/direction-provider'
import { PanelRightClose, PanelRightOpen, Settings } from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import { Sheet, SheetContent } from '@/components/ui/sheet'
import { Sidebar, SidebarContent } from '@/components/ui/sidebar'
import { SidebarNav } from './sidebar-nav'
import { AdminHeader } from './header'
import { useAuth } from '@/lib/auth'
import { adminUser } from '@/lib/admin-data'
import type { AdminRole } from '@/lib/admin-data'

interface AdminFrameProps {
  title: string
  children: React.ReactNode
}

const SIDEBAR_WIDTH = '260px'
const SIDEBAR_COLLAPSED_WIDTH = '80px'
const SIDEBAR_STORAGE_KEY = 'admin_sidebar_collapsed'

const sidebarListeners = new Set<() => void>()
let demoToastShown = false

function getSidebarCollapsedSnapshot(): boolean {
  if (typeof window === 'undefined') return false
  return window.localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true'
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
  window.localStorage.setItem(SIDEBAR_STORAGE_KEY, String(next))
  sidebarListeners.forEach(cb => cb())
}

export function AdminFrame({ title, children }: AdminFrameProps) {
  const pathname = usePathname()
  const router = useRouter()
  const collapsed = useSyncExternalStore(
    subscribeSidebarCollapsed,
    getSidebarCollapsedSnapshot,
    () => false
  )
  const [mobile, setMobile] = useState(false)
  const { user, logout } = useAuth()

  const role: AdminRole = user?.role === 'admin' ? 'admin' : adminUser.role
  const isDemo = user?.isDemo === true

  useEffect(() => {
    setMobile(false)
  }, [pathname])

  useEffect(() => {
    if (isDemo && !demoToastShown) {
      demoToastShown = true
      toast.warning('حالت نمایشی فعال است', {
        id: 'admin-demo-mode',
        description: 'همهٔ داده‌ها «نمونه» هستند و امکان ثبت یا تغییر اطلاعات وجود ندارد.',
      })
    }
  }, [isDemo])

  const sidebarWidth = collapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_WIDTH
  const isSettingsActive = pathname === '/admin/settings'

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  return (
    <DirectionProvider direction='rtl'>
      <div
        className='admin-layout relative flex h-screen overflow-hidden bg-[#faf6f4] text-[#241d20]'
        style={{ '--sidebar-w': sidebarWidth } as React.CSSProperties}
      >
        <Sheet
          open={mobile}
          onOpenChange={open => setMobile(open)}
        >
          <SheetContent className='flex w-[260px] flex-col p-0 lg:hidden'>
            <div className='flex items-center gap-2.5 border-b border-border/50 px-3 py-4'>
              <div className='flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground'>
                ر
              </div>
              <div className='flex min-w-0 flex-col text-right leading-tight'>
                <h2 className='truncate text-sm font-bold text-sidebar-foreground'>روک‌تین</h2>
                <p className='truncate text-[10px] text-sidebar-foreground/60'>پنل مدیریت</p>
              </div>
            </div>
            <div className='min-h-0 flex-1 overflow-y-auto'>
              <SidebarNav
                collapsed={false}
                role={role}
                onNavigate={() => setMobile(false)}
              />
            </div>
            <div className='mt-auto border-t border-border/50 px-3 py-3'>
              <Link
                href='/admin/settings'
                onClick={() => setMobile(false)}
                className={cn(
                  'flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors',
                  isSettingsActive
                    ? 'bg-accent font-semibold text-foreground'
                    : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground'
                )}
              >
                <Settings className='size-4 shrink-0' />
                <span className='truncate'>تنظیمات</span>
              </Link>
            </div>
          </SheetContent>
        </Sheet>

        <Sidebar style={{ width: sidebarWidth }}>
          <div
            className={cn(
              'flex items-center border-b border-border/50 py-4',
              collapsed ? 'flex-col justify-center gap-2.5 px-2' : 'gap-2.5 px-3'
            )}
          >
            <div className='flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground'>
              ر
            </div>
            {!collapsed && (
              <div className='flex min-w-0 flex-col text-right leading-tight'>
                <h2 className='truncate text-sm font-bold text-sidebar-foreground'>روک‌تین</h2>
                <p className='truncate text-[10px] text-sidebar-foreground/60'>پنل مدیریت</p>
              </div>
            )}
            <button
              type='button'
              className={cn(
                'flex size-7 shrink-0 items-center justify-center rounded-lg border border-border/60 bg-background text-sidebar-foreground transition-colors hover:bg-accent',
                !collapsed && 'ms-auto'
              )}
              onClick={toggleSidebarCollapsed}
              aria-label={collapsed ? 'باز کردن منوی کناری' : 'جمع کردن منوی کناری'}
              title={collapsed ? 'باز کردن منو' : 'جمع کردن منو'}
            >
              {collapsed ? (
                <PanelRightOpen className='size-4' />
              ) : (
                <PanelRightClose className='size-4' />
              )}
            </button>
          </div>

          <SidebarContent>
            <SidebarNav
              collapsed={collapsed}
              role={role}
            />
          </SidebarContent>

          <div
            className={cn(
              'mt-auto border-t border-border/50 bg-background/50',
              collapsed ? 'px-2 py-3' : 'px-3 py-3'
            )}
          >
            <Link
              href='/admin/settings'
              title={collapsed ? 'تنظیمات' : undefined}
              aria-label='تنظیمات'
              aria-current={isSettingsActive ? 'page' : undefined}
              className={cn(
                'flex w-full items-center rounded-lg border border-border/60 bg-background text-sm transition-colors hover:bg-accent',
                isSettingsActive
                  ? 'border-[#eadfdb] bg-accent font-semibold text-foreground'
                  : 'text-sidebar-foreground/75 hover:text-sidebar-foreground',
                collapsed ? 'h-9 justify-center px-0' : 'gap-2 px-3 py-2'
              )}
            >
              <Settings className='size-4 shrink-0' />
              {!collapsed && <span className='truncate'>تنظیمات</span>}
            </Link>
          </div>
        </Sidebar>

        <div
          className={cn(
            'flex min-w-0 flex-1 flex-col overflow-hidden',
            'lg:mr-[var(--sidebar-w)]'
          )}
        >
          <AdminHeader
            title={title}
            onMenu={() => setMobile(prev => !prev)}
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
    </DirectionProvider>
  )
}
