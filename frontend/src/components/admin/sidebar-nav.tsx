'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { Role, isStaffRole } from '@rookteen/shared'
import {
  adminNavGroups,
  adminSettingsItem,
  isAdminItemActive,
  type AdminNavItem,
} from '@/lib/admin-nav'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

// Re-exported for any file that imported it from here before.
export const navGroups = adminNavGroups

/*
 * Sizing contract (this is what makes the collapse smooth):
 *  - sidebar is 260px expanded / 72px collapsed, with 12px padding on each side
 *  - every row's icon lives in a fixed 48px cell = (72 - 2*12)
 *  so icons never move while the width animates; only labels fade and get clipped.
 * Transitions only run once the aside has `data-animate="true"` (set after first paint),
 * so a persisted "collapsed" state never animates on page load.
 */
const FADE =
  'motion-reduce:transition-none group-data-[animate=true]/sidebar:transition-opacity group-data-[animate=true]/sidebar:duration-350'

const fade = (collapsed: boolean) =>
  cn(FADE, collapsed ? 'opacity-0' : 'opacity-100 group-data-[animate=true]/sidebar:delay-100')

function SidebarLink({
  item,
  active,
  collapsed,
  count = 0,
  onNavigate,
}: {
  item: AdminNavItem
  active: boolean
  collapsed: boolean
  count?: number
  onNavigate?: () => void
}) {
  const Icon = item.icon

  return (
    <Tooltip disabled={!collapsed}>
      <TooltipTrigger
        render={
          <Link
            href={item.href}
            onClick={onNavigate}
            aria-label={item.label}
            aria-current={active ? 'page' : undefined}
          />
        }
        className={cn(
          'relative flex h-10 w-full items-center overflow-hidden rounded-xl text-[13px] font-medium outline-none',
          'transition-[background-color,color,box-shadow,font-weight] duration-350 ease-out motion-reduce:transition-none',
          'focus-visible:ring-2 focus-visible:ring-brand/40',
          active
            ? 'bg-brand-tint font-semibold text-brand'
            : 'text-ink-sub hover:bg-canvas hover:text-ink'
        )}
        style={{ fontFamily: "'IRANSansXV', 'IRANSansX', sans-serif" }}
      >
        <span className='relative flex h-10 w-12 shrink-0 items-center justify-center'>
          <Icon className='size-[18px] transition-colors duration-350 ease-out motion-reduce:transition-none' />
          <span
            aria-hidden
            className={cn(
              'absolute end-2.5 top-2 size-2 rounded-full bg-brand ring-2 ring-white',
              count > 0 && collapsed ? 'opacity-100' : 'opacity-0',
              FADE
            )}
          />
        </span>
        <span
          className={cn(
            'min-w-0 flex-1 truncate whitespace-nowrap pe-2 text-start',
            fade(collapsed)
          )}
        >
          {item.label}
        </span>
        {count > 0 && (
          <span
            className={cn(
              'me-2 flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-brand px-1.5 text-[10px] font-bold text-white',
              fade(collapsed)
            )}
          >
            {count.toLocaleString('fa-IR')}
          </span>
        )}
      </TooltipTrigger>
      <TooltipContent>{item.label}</TooltipContent>
    </Tooltip>
  )
}

export function SidebarBrand({
  collapsed,
  onNavigate,
  href = '/admin',
}: {
  collapsed: boolean
  onNavigate?: () => void
  href?: string
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-label='روک‌تین، پنل مدیریت'
      className='flex h-16 shrink-0 items-center overflow-hidden border-b border-line px-3 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/40'
    >
      <span className='flex h-10 w-12 shrink-0 items-center justify-center'>
        <span className='flex size-9 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground'>
          ر
        </span>
      </span>
      <span className={cn('flex min-w-0 flex-col whitespace-nowrap leading-tight', fade(collapsed))}>
        <b className='truncate text-sm font-bold text-ink'>روک‌تین</b>
        <span className='truncate text-[11px] text-ink-muted'>پنل مدیریت</span>
      </span>
    </Link>
  )
}

interface SidebarNavProps {
  collapsed: boolean
  role?: Role
  /** e.g. { applications: 4 }. Badge is hidden when the value is 0 or missing. */
  badges?: Record<string, number>
  /** called after a link is clicked (use it to close the mobile drawer) */
  onNavigate?: () => void
}

export function SidebarNav({
  collapsed,
  badges = {},
  onNavigate,
  role = Role.ADMIN,
}: SidebarNavProps) {
  const pathname = usePathname()
  const allowedSections =
    role === Role.SUPPORT
      ? new Set(['tickets'])
      : role === Role.CATALOG_MANAGER
        ? new Set(['products', 'categories', 'brands'])
        : null
  const groups = allowedSections
    ? adminNavGroups
        .map(group => ({
          ...group,
          items: group.items.filter(item => allowedSections.has(item.key)),
        }))
        .filter(group => group.items.length > 0)
    : adminNavGroups

  return (
    <nav
      dir='rtl'
      aria-label='ناوبری مدیریت'
      className='flex w-full flex-col px-3 py-2'
    >
      {groups.map(group => (
        <div key={group.label}>
          {/* Same row in both states: a text label when expanded, a thin divider when collapsed */}
          <div className='relative h-8'>
            <p
              className={cn(
                'absolute inset-x-3.5 top-1/2 -translate-y-1/2 truncate whitespace-nowrap text-[11px] font-semibold text-ink-muted',
                fade(collapsed)
              )}
            >
              {group.label}
            </p>
            <span
              aria-hidden
              className={cn(
                'absolute inset-x-3 top-1/2 h-px -translate-y-1/2 bg-line',
                FADE,
                collapsed ? 'opacity-100 group-data-[animate=true]/sidebar:delay-100' : 'opacity-0'
              )}
            />
          </div>

          <ul className='flex flex-col gap-0.5'>
            {group.items.map(item => {
              const count = item.badgeKey ? (badges[item.badgeKey] ?? 0) : 0
              return (
                <li key={item.href}>
                  <SidebarLink
                    item={item}
                    active={isAdminItemActive(item.href, pathname)}
                    collapsed={collapsed}
                    count={count}
                    onNavigate={onNavigate}
                  />
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}

/** Brand + scrollable nav + pinned Settings. Used by the desktop rail and the mobile drawer. */
export function AdminSidebarPanel({
  collapsed,
  badges,
  onNavigate,
  role = Role.ADMIN,
}: SidebarNavProps) {
  const pathname = usePathname()

  return (
    <>
      <SidebarBrand
        collapsed={collapsed}
        onNavigate={onNavigate}
        href={
          role === Role.SUPPORT
            ? '/admin/tickets'
            : role === Role.CATALOG_MANAGER
              ? '/admin/products'
              : '/admin'
        }
      />

      <div className='min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'>
        <SidebarNav
          collapsed={collapsed}
          badges={badges}
          onNavigate={onNavigate}
          role={role}
        />
      </div>

      {isStaffRole(role) && (
        <div className='shrink-0 border-t border-line p-3'>
          <SidebarLink
            item={adminSettingsItem}
            active={isAdminItemActive(adminSettingsItem.href, pathname)}
            collapsed={collapsed}
            onNavigate={onNavigate}
          />
        </div>
      )}
    </>
  )
}
