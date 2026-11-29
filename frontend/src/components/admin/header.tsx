'use client'

import { Bell, ChevronLeft } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

interface AdminHeaderProps {
  title: string
  onMenu: () => void
  adminName: string
  role: string
}

export function AdminHeader({ title, onMenu, adminName, role }: AdminHeaderProps) {
  return (
    <header className='admin-topbar flex shrink-0 items-center justify-between gap-4 px-4 py-3 border-b border-border bg-background'>
      <div className='flex items-center gap-3 lg:ml-4'>
        <button
          className='hidden size-8 items-center justify-center rounded-lg border border-border bg-background text-foreground hover:bg-accent md:flex'
          onClick={onMenu}
          aria-label='فهرست'
        >
          <span className='sr-only'>فهرست</span>
        </button>

        <div className='flex items-center gap-1.5 text-xs text-muted-foreground'>
          <span>مدیریت روک‌تین</span>
          <ChevronLeft className='size-3.5 rtl:rotate-180' aria-hidden />
          <b className='text-foreground font-semibold'>{title}</b>
        </div>
      </div>

      <h1 className='sr-only'>{title}</h1>

      <div className='flex items-center gap-3 lg:gap-4 min-w-[260px]'>
        <div className='flex items-center rounded-lg border border-border bg-background text-muted-foreground hidden sm:flex'>
          <span className='px-2 size-5'>🔍</span>
          <input
            className='flex-1 px-2 py-1.5 text-sm outline-none placeholder:text-muted-foreground/70'
            placeholder='جستجو در پنل...'
          />
        </div>

        <button
          className='relative size-8 rounded-lg border border-border bg-background text-foreground hover:bg-accent'
          aria-label='اعلان‌ها'
        >
          <Bell className='size-5' />
          <span className='absolute -top-1 -right-1 size-2.5 rounded-full bg-destructive text-destructive-foreground text-[8px] font-bold'>۳</span>
        </button>

        <div className='flex items-center gap-2 ml-auto'>
          <div className='hidden items-center gap-2 md:flex'>
            <div className='flex size-7 items-center justify-center rounded-lg bg-accent/50 text-accent-foreground text-sm font-bold'>
              آ
            </div>
            <div className='text-right leading-tight'>
              <b className='text-sm text-foreground font-semibold'>{adminName}</b>
              <span className='text-xs text-muted-foreground'>{role}</span>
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
