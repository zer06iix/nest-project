'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import * as React from 'react'
import { ChevronLeft } from 'lucide-react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'

export interface SidebarItemProps {
  href: string
  label: string
  icon: React.ReactNode
  active?: boolean
  badge?: React.ReactNode
  collapsed?: boolean
  className?: string
}

const SidebarItem = React.forwardRef<HTMLAnchorElement, SidebarItemProps>(
  ({ className, href, label, icon, active = false, badge, collapsed = false, ...props }, ref) => {
    const pathname = usePathname()
    const isActive = active || pathname === href

    return (
      <Link
        ref={ref}
        href={href}
        title={collapsed ? label : undefined}
        aria-label={label}
        className={cn(
          'flex items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1',
          collapsed && 'justify-center px-2',
          isActive
            ? 'border-border bg-accent text-accent-foreground shadow-sm'
            : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
          className
        )}
        {...props}
      >
        {isActive && <span className='sr-only'>فعال</span>}
        <span className='flex items-center justify-center'>{icon}</span>
        {!collapsed && <span className='flex-1 text-right'>{label}</span>}
        {!collapsed && badge && <span className='shrink-0'>{badge}</span>}
      </Link>
    )
  }
)
SidebarItem.displayName = 'SidebarItem'

interface SidebarGroupProps {
  label: string
  className?: string
}

const SidebarGroup = React.forwardRef<HTMLHeadingElement, SidebarGroupProps>(
  ({ className, label, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn(
        'flex items-center gap-1.5 px-3 py-2 text-[10px] font-semibold tracking-wider text-muted-foreground uppercase',
        className
      )}
      {...props}
    >
      {label}
    </h3>
  )
)
SidebarGroup.displayName = 'SidebarGroup'

interface SidebarMenuProps {
  className?: string
}

const SidebarMenu = React.forwardRef<HTMLDivElement, SidebarMenuProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('space-y-1 px-1', className)}
      {...props}
    />
  )
)
SidebarMenu.displayName = 'SidebarMenu'

interface SidebarFooterProps {
  className?: string
}

const SidebarFooter = React.forwardRef<HTMLDivElement, SidebarFooterProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('px-3 py-4', className)}
      {...props}
    />
  )
)
SidebarFooter.displayName = 'SidebarFooter'

interface SidebarProps {
  className?: string
  children?: React.ReactNode
}

const Sidebar = React.forwardRef<HTMLElement, React.ComponentPropsWithoutRef<'aside'>>(
  ({ className, children, ...props }, ref) => (
    <aside
      ref={ref}
      className={cn(
        // hidden below lg; the mobile layout uses the Sheet instead
        'fixed inset-y-0 right-0 z-30 hidden lg:flex flex-col max-h-full shrink-0 border-l bg-sidebar text-sidebar-foreground transition-[width] duration-300 ease-in-out',
        className
      )}
      {...props}
    >
      {children}
    </aside>
  )
)
Sidebar.displayName = 'Sidebar'

interface SidebarContentProps {
  className?: string
}

const SidebarContent = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<'div'>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      dir='ltr'
      className={cn(
        'admin-scroll min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain',
        className
      )}
      {...props}
    />
  )
)
SidebarContent.displayName = 'SidebarContent'

export {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarMenu,
  SidebarItem,
  SidebarFooter,
  ChevronLeft,
}
