'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, X, ChevronLeft } from 'lucide-react'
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

export function AdminFrame({ title, children }: AdminFrameProps) {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)
  const [mobile, setMobile] = useState(false)
  const { user } = useAuth()

  const role: AdminRole = user?.role === 'admin' ? 'admin' : adminUser.role

  // Close the mobile sheet whenever the route changes
  useEffect(() => {
    setMobile(false)
  }, [pathname])

  const sidebarWidth = collapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_WIDTH

  return (
    <div
      className='admin-layout relative min-h-screen bg-background text-foreground'
      // Single CSS variable so Tailwind sees only static class names below
      style={{ '--sidebar-w': sidebarWidth } as React.CSSProperties}
    >
      {/* Mobile menu button + sheet sidebar (controlled by `mobile`) */}
      <button
        type='button'
        className='fixed inset-y-0 right-0 z-40 flex items-center pl-4 pr-2 lg:hidden'
        aria-label='فهرست'
        onClick={() => setMobile(true)}
      >
        <Menu className='size-6' />
      </button>

      <Sheet
        open={mobile}
        onOpenChange={open => setMobile(open)}
      >
        <SheetContent className='w-[260px] lg:hidden'>
          <SidebarNav
            collapsed={false}
            role={role}
          />
          <div className='mt-auto border-t border-border/50 px-3 py-4'>
            <p className='text-[10px] text-sidebar-foreground/50'>نسخه آزمایشی ۱.۰</p>
          </div>
        </SheetContent>
      </Sheet>

      {/* Desktop sidebar */}
      <Sidebar style={{ width: sidebarWidth }}>
        <div className='flex items-center gap-2.5 border-l border-border/50 px-3 py-4'>
          <div className='flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground'>
            ر
          </div>
          {!collapsed && (
            <div className='flex flex-col text-left leading-tight'>
              <h2 className='text-sm font-bold text-sidebar-foreground'>روک‌تین</h2>
              <p className='text-[10px] text-sidebar-foreground/60'>پنل مدیریت</p>
            </div>
          )}
          <button
            type='button'
            className='ml-auto flex size-7 items-center justify-center rounded-lg border border-border/60 bg-background text-sidebar-foreground transition-colors hover:bg-accent'
            onClick={() => setCollapsed(prev => !prev)}
            aria-label='بستن/باز کردن ناوبری'
          >
            {collapsed ? (
              <ChevronLeft className='size-4 rtl:rotate-180' />
            ) : (
              <X className='size-4' />
            )}
          </button>
        </div>

        <SidebarContent>
          <SidebarNav
            collapsed={collapsed}
            role={role}
          />
        </SidebarContent>

        <div className='mt-auto border-t border-border/50 bg-background/50 px-3 py-4'>
          <p className='text-[10px] text-sidebar-foreground/50'>نسخه آزمایشی ۱.۰</p>
          <Link
            href='/login'
            className='mt-3 flex w-full items-center gap-2 rounded-lg border border-border/60 bg-background px-3 py-2 text-left text-sm text-sidebar-foreground/70 transition-colors hover:bg-accent'
          >
            <X className='size-4' />
            <span className='truncate'>خروج از حساب</span>
          </Link>
        </div>
      </Sidebar>

      {/* Content: reserves space for the sidebar only at lg and up */}
      <div
        className={cn(
          'flex min-w-0 flex-col transition-[margin] duration-300 ease-in-out',
          'lg:mr-[var(--sidebar-w)]'
        )}
      >
        <AdminHeader
          title={title}
          onMenu={() => setMobile(prev => !prev)}
          adminName={user?.fullName ?? adminUser.name}
          role={role}
        />
        <main className='flex-1'>{children}</main>
      </div>
    </div>
  )
}
