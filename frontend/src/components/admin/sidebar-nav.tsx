'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { permissions, type AdminRole, type EntityKey } from '@/lib/admin-data'
import {
  ALWAYS_ALLOWED,
  adminNavGroups,
  isAdminItemActive,
  type AdminNavGroup,
} from '@/lib/admin-nav'

// Re-exported for any file that imported it from here before.
export const navGroups = adminNavGroups

export function getVisibleGroups(role: AdminRole): AdminNavGroup[] {
  return adminNavGroups
    .map(group => ({
      ...group,
      items: group.items.filter(
        item =>
          ALWAYS_ALLOWED.includes(item.key) ||
          permissions[role].includes(item.key as EntityKey)
      ),
    }))
    .filter(group => group.items.length > 0)
}

interface SidebarNavProps {
  collapsed: boolean
  role: AdminRole
  /** e.g. { applications: 4 }. Badge is hidden when the value is 0 or missing. */
  badges?: Record<string, number>
  /** called after a link is clicked (use it to close the mobile drawer) */
  onNavigate?: () => void
}

export function SidebarNav({ collapsed, role, badges = {}, onNavigate }: SidebarNavProps) {
  const pathname = usePathname()
  const groups = getVisibleGroups(role)

  return (
    <nav
      aria-label='ناوبری مدیریت'
      className='admin-scroll flex h-full min-h-0 w-full flex-col overflow-y-auto overflow-x-hidden overscroll-contain px-2 py-3'
    >
      {groups.map((group, index) => (
        <div
          key={group.label}
          className={cn(index > 0 && 'mt-4')}
        >
          {collapsed ? (
            index > 0 && <div className='mx-3 mb-2 h-px bg-border/60' />
          ) : (
            <p className='px-3 pb-1.5 text-[11px] font-semibold text-muted-foreground'>
              {group.label}
            </p>
          )}

          <ul className='flex flex-col gap-0.5'>
            {group.items.map(item => {
              const Icon = item.icon
              const active = isAdminItemActive(item.href, pathname)
              const count = item.badgeKey ? badges[item.badgeKey] ?? 0 : 0

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    title={collapsed ? item.label : undefined}
                    aria-label={collapsed ? item.label : undefined}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'group relative flex h-9 items-center gap-3 rounded-lg px-3 text-[13px] transition-colors',
                      'outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      collapsed && 'justify-center px-0',
                      active
                        ? 'bg-accent font-semibold text-foreground'
                        : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground'
                    )}
                  >
                    {active && (
                      <span
                        aria-hidden
                        className='absolute inset-y-2 start-0 w-0.5 rounded-full bg-primary'
                      />
                    )}
                    <Icon className='size-4 shrink-0' />
                    {!collapsed && <span className='min-w-0 flex-1 truncate'>{item.label}</span>}
                    {count > 0 &&
                      (collapsed ? (
                        <span
                          aria-label={`${count.toLocaleString('fa-IR')} مورد جدید`}
                          className='absolute end-2 top-1.5 size-2 rounded-full bg-destructive'
                        />
                      ) : (
                        <span className='flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[10px] font-bold text-primary-foreground'>
                          {count.toLocaleString('fa-IR')}
                        </span>
                      ))}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}
