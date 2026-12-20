'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Bell,
  ChevronDown,
  ChevronLeft,
  LogOut,
  PanelRight,
  PanelRightClose,
  PanelRightOpen,
  Search,
  Settings,
} from 'lucide-react'
import { adminRoleLabels, type AdminRole } from '@/lib/admin-data'
import { adminSettingsItem } from '@/lib/admin-nav'
import { getVisibleGroups } from '@/components/admin/sidebar-nav'
import { initialOf } from '@/lib/navigation'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export interface AdminNotification {
  id: string
  title: string
  time?: string
  href?: string
}

interface AdminHeaderProps {
  title: string
  /** Opens the mobile drawer (visible below lg). */
  onMenu: () => void
  /** Collapses / expands the desktop sidebar (visible from lg). */
  onToggleSidebar: () => void
  collapsed: boolean
  adminName: string
  role: AdminRole
  notifications?: AdminNotification[]
  onLogout?: () => void
  settingsHref?: string
}

function AdminSearch({ role }: { role: AdminRole }) {
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)

  const results = useMemo(() => {
    const q = query.trim()
    if (!q) return []
    return [
      ...getVisibleGroups(role).flatMap(g => g.items.map(i => ({ ...i, group: g.label }))),
      { ...adminSettingsItem, group: 'سیستم' },
    ]
      .filter(i => i.label.includes(q) || i.group.includes(q))
      .slice(0, 6)
  }, [query, role])

  const go = (href: string) => {
    setOpen(false)
    setQuery('')
    router.push(href)
  }

  return (
    <form
      role='search'
      className='relative w-full'
      onSubmit={e => {
        e.preventDefault()
        if (results[0]) go(results[0].href)
      }}
    >
      <Search
        className='pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground'
        aria-hidden
      />
      <input
        value={query}
        onChange={e => {
          setQuery(e.target.value)
          setOpen(true)
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 120)}
        onKeyDown={e => e.key === 'Escape' && setOpen(false)}
        aria-label='جستجو در بخش‌های پنل'
        placeholder='رفتن به بخش...'
        className='h-9 w-full rounded-lg border border-border bg-background ps-9 pe-3 text-sm outline-none placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-ring'
      />
      {open && query.trim() && (
        <ul className='absolute inset-x-0 top-full z-50 mt-1 overflow-hidden rounded-lg border border-border bg-popover p-1 shadow-lg'>
          {results.length === 0 ? (
            <li className='px-3 py-2 text-xs text-muted-foreground'>موردی پیدا نشد</li>
          ) : (
            results.map(r => (
              <li key={r.href}>
                <button
                  type='button'
                  onMouseDown={e => e.preventDefault()}
                  onClick={() => go(r.href)}
                  className='flex w-full items-center gap-2 rounded-md px-3 py-2 text-start text-sm hover:bg-accent'
                >
                  <r.icon className='size-4 text-muted-foreground' />
                  <span className='flex-1 truncate'>{r.label}</span>
                  <span className='text-[11px] text-muted-foreground'>{r.group}</span>
                </button>
              </li>
            ))
          )}
        </ul>
      )}
    </form>
  )
}

const TOGGLE_BUTTON =
  'size-9 shrink-0 items-center justify-center rounded-lg border border-[#eadfdb] text-[#241d20] hover:bg-[#faf6f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a52f47]/40'

export function AdminHeader({
  title,
  onMenu,
  onToggleSidebar,
  collapsed,
  adminName,
  role,
  notifications = [],
  onLogout,
  settingsHref = '/admin/settings',
}: AdminHeaderProps) {
  const router = useRouter()
  const unread = notifications.length
  const toggleLabel = collapsed ? 'باز کردن منوی کناری' : 'جمع کردن منوی کناری'

  return (
    <header className='admin-topbar flex h-16 shrink-0 items-center gap-3 border-b border-[#eadfdb] bg-white px-4 sm:px-6'>
      {/* Mobile: opens the drawer */}
      <button
        type='button'
        onClick={onMenu}
        aria-label='باز کردن منو'
        className={`flex lg:hidden ${TOGGLE_BUTTON}`}
      >
        <PanelRight className='size-4' />
      </button>

      {/* Desktop: collapses / expands the sidebar (Ctrl/Cmd + B) */}
      <button
        type='button'
        onClick={onToggleSidebar}
        aria-label={toggleLabel}
        aria-expanded={!collapsed}
        aria-keyshortcuts='Control+B Meta+B'
        title={`${toggleLabel} (Ctrl+B)`}
        className={`hidden lg:flex ${TOGGLE_BUTTON}`}
      >
        {collapsed ? <PanelRightOpen className='size-4' /> : <PanelRightClose className='size-4' />}
      </button>

      <div className='flex min-w-0 items-center gap-1.5 text-[13px] text-[#6b6065]'>
        <span className='hidden sm:inline'>مدیریت روک‌تین</span>
        <ChevronLeft
          className='hidden size-3.5 sm:block'
          aria-hidden
        />
        <b className='truncate font-semibold text-[#241d20]'>{title}</b>
      </div>
      <h1 className='sr-only'>{title}</h1>

      <div className='ms-auto flex items-center gap-2 sm:gap-3'>
        <div className='hidden w-56 md:block lg:w-72'>
          <AdminSearch role={role} />
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger
            aria-label={unread ? `اعلان‌ها، ${unread.toLocaleString('fa-IR')} مورد جدید` : 'اعلان‌ها'}
            className='relative flex size-9 items-center justify-center rounded-lg border border-border bg-background text-foreground hover:bg-accent'
          >
            <Bell className='size-4' />
            {unread > 0 && (
              <span className='absolute -end-1.5 -top-1.5 flex size-[18px] items-center justify-center rounded-full border-2 border-background bg-destructive text-[10px] font-bold leading-none text-white'>
                {unread > 9 ? '+۹' : unread.toLocaleString('fa-IR')}
              </span>
            )}
          </DropdownMenuTrigger>
          <DropdownMenuContent className='w-72'>
            <div className='px-3 py-2 text-sm font-semibold'>اعلان‌ها</div>
            <DropdownMenuSeparator />
            {unread === 0 ? (
              <div className='px-3 py-6 text-center text-xs text-muted-foreground'>
                اعلان جدیدی وجود ندارد
              </div>
            ) : (
              notifications.map(n => (
                <DropdownMenuItem
                  key={n.id}
                  onClick={() => n.href && router.push(n.href)}
                  className='flex flex-col items-start gap-0.5'
                >
                  <span className='text-sm'>{n.title}</span>
                  {n.time && <span className='text-[11px] text-muted-foreground'>{n.time}</span>}
                </DropdownMenuItem>
              ))
            )}
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger
            aria-label='منوی پروفایل'
            className='flex items-center gap-2 rounded-lg p-0.5 hover:bg-accent/60 sm:pe-2'
          >
            <span className='flex size-8 items-center justify-center rounded-lg bg-accent text-sm font-bold text-accent-foreground'>
              {initialOf(adminName)}
            </span>
            <span className='hidden flex-col items-start gap-0.5 text-right leading-tight md:flex'>
              <b className='text-sm font-semibold text-[#241d20]'>
                <bdi>{adminName}</bdi>
              </b>
              <span className='text-xs text-[#6b6065]'>{adminRoleLabels[role]}</span>
            </span>
            <ChevronDown className='hidden size-3.5 text-muted-foreground md:block' />
          </DropdownMenuTrigger>
          <DropdownMenuContent className='w-56'>
            <div className='flex flex-col gap-0.5 px-3 py-2'>
              <b className='truncate text-sm'>
                <bdi>{adminName}</bdi>
              </b>
              <span className='text-xs text-muted-foreground'>{adminRoleLabels[role]}</span>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => router.push(settingsHref)}>
              <Settings className='size-4' /> تنظیمات
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => router.push('/')}>بازگشت به سایت</DropdownMenuItem>
            {onLogout && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={onLogout}
                  className='text-destructive'
                >
                  <LogOut className='size-4' /> خروج از حساب
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
