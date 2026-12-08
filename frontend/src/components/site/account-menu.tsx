'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { DirectionProvider } from '@base-ui/react/direction-provider'
import {
  ChevronDown,
  Heart,
  LayoutDashboard,
  LogIn,
  LogOut,
  Settings,
  ShieldCheck,
  UserPlus,
  UserRound,
  type LucideIcon,
} from 'lucide-react'
import { useAuth, type User } from '@/lib/auth'
import { ACCOUNT_HREF, ADMIN_HREF, initialOf } from '@/lib/navigation'
import { notifySoon } from '@/lib/notify'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

/* ------------------------------------------------------------------ */
/* Shared helpers                                                      */
/* ------------------------------------------------------------------ */

const ROLE_LABELS: Record<string, string> = {
  admin: 'مدیر سیستم',
  seller: 'فروشنده',
  customer: 'کاربر',
}

function roleText(role: string) {
  return ROLE_LABELS[role] ?? 'کاربر'
}

type AccountItem = {
  key: string
  label: string
  icon: LucideIcon
  /** Items without an href are not built yet and show an "under development" toast. */
  href?: string
}

function buildItems(user: User): AccountItem[] {
  const items: AccountItem[] = []
  if (user.role === 'admin') {
    items.push({ key: 'admin', label: 'پنل مدیریت', icon: ShieldCheck, href: ADMIN_HREF })
  }
  if (user.role === 'seller') {
    items.push({
      key: 'seller',
      label: 'داشبورد فروشنده',
      icon: LayoutDashboard,
      href: '/seller/dashboard',
    })
  }
  items.push(
    { key: 'account', label: 'حساب کاربری', icon: UserRound, href: ACCOUNT_HREF },
    { key: 'favorites', label: 'علاقه‌مندی‌ها', icon: Heart },
    { key: 'settings', label: 'تنظیمات حساب', icon: Settings }
  )
  return items
}

function SoonBadge() {
  return (
    <span className='ms-auto rounded-md bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold text-amber-700'>
      به‌زودی
    </span>
  )
}

function Avatar({ name, size = 'md' }: { name: string; size?: 'sm' | 'md' }) {
  return (
    <span
      aria-hidden='true'
      className={`flex shrink-0 items-center justify-center rounded-lg bg-[#fff0ed] font-black text-[#a52f47] ${
        size === 'sm' ? 'size-7 text-sm' : 'size-11 rounded-xl text-lg'
      }`}
    >
      {initialOf(name)}
    </span>
  )
}

/* ------------------------------------------------------------------ */
/* Desktop / header control                                            */
/* ------------------------------------------------------------------ */

/**
 * Reserves the control's space while the stored session is being read, so the
 * logged-out button never flashes and the header does not jump.
 */
function AccountPlaceholder() {
  return (
    <div
      aria-hidden='true'
      className='h-10 w-10 sm:w-[140px]'
    />
  )
}

export function AccountMenu() {
  const { user, loading, logout } = useAuth()
  const router = useRouter()

  if (loading) return <AccountPlaceholder />

  if (!user) {
    return (
      <Link
        href='/login'
        className='inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-primary px-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90 sm:px-4'
      >
        <LogIn className='size-4 shrink-0' />
        <span className='hidden sm:inline'>ورود / ثبت‌نام</span>
        <span className='sm:hidden'>ورود</span>
      </Link>
    )
  }

  const items = buildItems(user)

  return (
    <DirectionProvider direction='rtl'>
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label='منوی حساب کاربری'
          className='inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-white ps-1.5 pe-2.5 transition-colors hover:bg-accent data-[popup-open]:bg-accent'
        >
          <Avatar
            name={user.fullName}
            size='sm'
          />
          <span className='hidden max-w-[120px] truncate text-sm font-semibold md:block'>
            <bdi>{user.fullName}</bdi>
          </span>
          <ChevronDown className='size-4 shrink-0 text-muted-foreground' />
        </DropdownMenuTrigger>

        <DropdownMenuContent
          align='end'
          className='w-64'
        >
          <DropdownMenuLabel className='flex items-center gap-3 pb-3'>
            <Avatar name={user.fullName} />
            <div className='min-w-0'>
              <p className='truncate text-sm font-bold'>
                <bdi>{user.fullName}</bdi>
              </p>
              <p className='mt-0.5 text-xs text-muted-foreground'>{roleText(user.role)}</p>
              {user.phone && (
                <p
                  dir='ltr'
                  className='mt-0.5 text-start text-xs text-muted-foreground'
                >
                  {user.phone}
                </p>
              )}
            </div>
          </DropdownMenuLabel>

          <DropdownMenuSeparator />

          {items.map(item => {
            const Icon = item.icon
            return (
              <DropdownMenuItem
                key={item.key}
                onClick={() => (item.href ? router.push(item.href) : notifySoon(item.label))}
              >
                <Icon className='size-4 shrink-0 text-muted-foreground' />
                <span>{item.label}</span>
                {!item.href && <SoonBadge />}
              </DropdownMenuItem>
            )
          })}

          <DropdownMenuSeparator />

          <DropdownMenuItem
            onClick={logout}
            className='text-destructive data-[highlighted]:bg-destructive/10 data-[highlighted]:text-destructive focus:bg-destructive/10 focus:text-destructive'
          >
            <LogOut className='size-4 shrink-0' />
            <span>خروج از حساب</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </DirectionProvider>
  )
}

/* ------------------------------------------------------------------ */
/* Mobile drawer section                                               */
/* ------------------------------------------------------------------ */

export function AccountSection({ onNavigate }: { onNavigate: () => void }) {
  const { user, loading, logout } = useAuth()
  const router = useRouter()

  if (loading)
    return (
      <div
        className='h-24'
        aria-hidden='true'
      />
    )

  const row =
    'flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-sm text-foreground transition-colors hover:bg-accent'

  const go = (href: string) => {
    onNavigate()
    router.push(href)
  }

  if (!user) {
    return (
      <div className='flex flex-col gap-1'>
        <button
          className={row}
          onClick={() => go('/login')}
        >
          <LogIn className='size-4 text-muted-foreground' /> ورود
        </button>
        <button
          className={row}
          onClick={() => go('/signup')}
        >
          <UserPlus className='size-4 text-muted-foreground' /> ثبت‌نام
        </button>
      </div>
    )
  }

  return (
    <div className='flex flex-col gap-1'>
      <div className='flex items-center gap-3 px-3 py-2'>
        <Avatar name={user.fullName} />
        <div className='min-w-0'>
          <p className='truncate text-sm font-bold'>
            <bdi>{user.fullName}</bdi>
          </p>
          <p className='truncate text-xs text-muted-foreground'>{roleText(user.role)}</p>
        </div>
      </div>

      {buildItems(user).map(item => {
        const Icon = item.icon
        return (
          <button
            key={item.key}
            className={row}
            onClick={() => (item.href ? go(item.href) : notifySoon(item.label))}
          >
            <Icon className='size-4 text-muted-foreground' />
            <span>{item.label}</span>
            {!item.href && <SoonBadge />}
          </button>
        )
      })}

      <button
        className={`${row} text-destructive hover:bg-destructive/10`}
        onClick={() => {
          onNavigate()
          logout()
        }}
      >
        <LogOut className='size-4' /> خروج از حساب
      </button>
    </div>
  )
}
