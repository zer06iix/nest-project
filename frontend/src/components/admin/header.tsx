'use client'

import { Bell, ChevronLeft } from 'lucide-react'
import { adminRoleLabels, type AdminRole } from '@/lib/admin-data'

interface AdminHeaderProps {
  title: string
  onMenu: () => void
  adminName: string
  role: AdminRole
}

export function AdminHeader({ title, onMenu, adminName, role }: AdminHeaderProps) {
  return (
    <header className='admin-topbar flex shrink-0 items-center justify-between gap-4 border-b border-border bg-background px-4 py-3'>
      <div className='flex items-center gap-3 lg:ml-4'>
        <button
          className='hidden size-8 items-center justify-center rounded-lg border border-border bg-background text-foreground hover:bg-accent md:flex'
          onClick={onMenu}
          aria-label='فهرست'
        >
          <span className='sr-only'>فهرست</span>
        </button>

        <div className='flex items-center gap-1.5 text-[13px] text-[#6b6065]'>
          <span>مدیریت روک‌تین</span>
          <ChevronLeft
            className='size-3.5 rtl:rotate-180'
            aria-hidden
          />
          <b className='font-semibold text-foreground'>{title}</b>
        </div>
      </div>

      <h1 className='sr-only'>{title}</h1>

      <div className='flex min-w-[260px] items-center gap-3 lg:gap-4'>
        <div className='hidden items-center rounded-lg border border-border bg-background text-muted-foreground sm:flex'>
          <span className='size-5 px-2'>🔍</span>
          <input
            className='flex-1 px-2 py-1.5 text-sm outline-none placeholder:text-muted-foreground/70'
            placeholder='جستجو در پنل...'
          />
        </div>

        <button
          className='relative size-9 rounded-lg border border-border bg-background text-foreground hover:bg-accent'
          aria-label='اعلان‌ها'
        >
          <Bell className='mx-auto size-5' />
          <span className='absolute -end-1.5 -top-1.5 flex size-[18px] items-center justify-center rounded-full border-2 border-background bg-destructive text-[10px] font-bold leading-none text-white'>
            ۳
          </span>
        </button>

        <div className='ml-auto flex items-center gap-2'>
          <div className='hidden items-center gap-2.5 md:flex'>
            <div className='flex size-8 items-center justify-center rounded-lg bg-accent/50 text-sm font-bold text-accent-foreground'>
              آ
            </div>
            <div className='flex flex-col gap-0.5 text-right leading-tight'>
              <b className='text-sm font-semibold text-foreground'>
                <bdi>{adminName}</bdi>
              </b>
              <span className='text-xs text-[#6b6065]'>{adminRoleLabels[role]}</span>
            </div>
          </div>
          <button
            className='size-8 rounded-lg border border-border bg-background text-foreground hover:bg-accent md:hidden'
            aria-label='پروفایل'
          >
            <span className='text-sm font-bold'>آ</span>
          </button>
        </div>
      </div>
    </header>
  )
}
