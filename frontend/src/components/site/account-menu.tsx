'use client'

import { useRouter } from 'next/navigation'
import {
  ChevronDown,
  CircleUserRound,
  LogIn,
  LogOut,
  Settings,
  ShieldCheck,
  UserPlus,
} from 'lucide-react'
import { useAuth } from '@/lib/auth'
import { ACCOUNT_HREF, ADMIN_HREF, isAdminRole, roleLabel } from '@/lib/navigation'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

/** Desktop account control: login button when signed out, dropdown when signed in. */
export function AccountMenu() {
  const { user, logout } = useAuth()
  const router = useRouter()

  if (!user) {
    return (
      <div className='flex items-center gap-1'>
        <Button
          variant='ghost'
          size='sm'
          onClick={() => router.push('/login')}
          className='gap-2 text-sm font-medium'
        >
          <LogIn className='size-4 shrink-0' />
          <span className='hidden sm:inline'>ورود / ثبت‌نام</span>
          <span className='sm:hidden'>ورود</span>
        </Button>
      </div>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label='منوی حساب کاربری'
        className='flex items-center gap-2 rounded-full px-1.5 py-1 hover:bg-accent'
      >
        <span className='flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-foreground'>
          <CircleUserRound className='size-4' />
        </span>
        <ChevronDown className='size-4 shrink-0 text-muted-foreground' />
      </DropdownMenuTrigger>
      <DropdownMenuContent className='min-w-52'>
        <div className='flex flex-col gap-0.5 px-3 py-2'>
          <span className='max-w-[200px] truncate text-sm font-medium'>
            <bdi>{user.fullName}</bdi>
          </span>
          <span className='text-xs text-muted-foreground'>{roleLabel(user.role)}</span>
        </div>
        <DropdownMenuSeparator />
        {isAdminRole(user.role) && (
          <DropdownMenuItem onClick={() => router.push(ADMIN_HREF)}>
            <ShieldCheck className='size-4' /> پنل مدیریت
          </DropdownMenuItem>
        )}
        <DropdownMenuItem onClick={() => router.push(ACCOUNT_HREF)}>
          <Settings className='size-4' /> تنظیمات حساب
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={logout}
          className='text-destructive'
        >
          <LogOut className='size-4' /> خروج از حساب
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** Same logic rendered as plain list rows, for the mobile drawer. */
export function AccountSection({ onNavigate }: { onNavigate: () => void }) {
  const { user, logout } = useAuth()
  const router = useRouter()

  const go = (href: string) => {
    onNavigate()
    router.push(href)
  }

  const row =
    'flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-sm text-foreground transition-colors hover:bg-accent'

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
        <span className='flex size-9 shrink-0 items-center justify-center rounded-full bg-muted'>
          <CircleUserRound className='size-4' />
        </span>
        <div className='min-w-0'>
          <p className='truncate text-sm font-medium'>
            <bdi>{user.fullName}</bdi>
          </p>
          <p className='truncate text-xs text-muted-foreground'>{roleLabel(user.role)}</p>
        </div>
      </div>
      {isAdminRole(user.role) && (
        <button
          className={row}
          onClick={() => go(ADMIN_HREF)}
        >
          <ShieldCheck className='size-4 text-muted-foreground' /> پنل مدیریت
        </button>
      )}
      <button
        className={row}
        onClick={() => go(ACCOUNT_HREF)}
      >
        <Settings className='size-4 text-muted-foreground' /> تنظیمات حساب
      </button>
      <button
        className={`${row} text-destructive`}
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
