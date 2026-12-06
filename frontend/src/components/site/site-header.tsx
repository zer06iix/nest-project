'use client'

import { Suspense, useState } from 'react'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { Menu, Search, Share2, Store } from 'lucide-react'
import { useAuth } from '@/lib/auth'
import {
  SLOGAN,
  canRegisterShop,
  categoriesLink,
  isCategoriesActive,
  isLinkActive,
  primaryLinks,
  registerShopHref,
  registerShopLink,
  type NavLinkItem,
} from '@/lib/navigation'
import { AccountMenu } from '@/components/site/account-menu'
import { MobileNavigationDrawer } from '@/components/site/mobile-navigation-drawer'

export function Brand() {
  return (
    <Link
      href='/'
      className='flex items-center gap-2.5'
      aria-label='روک‌تین'
    >
      <div className='brand-mark text-white'>
        <Store className='size-5' />
      </div>
      <span className='hidden text-lg font-black tracking-tight text-slate-950 sm:block'>
        روک‌تین
      </span>
    </Link>
  )
}

export function SearchBar({ className = '' }: { className?: string }) {
  return (
    <form
      action='/search'
      role='search'
      className={`relative w-full ${className}`}
    >
      <input
        name='q'
        className='search-input w-full'
        placeholder='نام محصول، برند یا مدل را جستجو کنید'
        aria-label='جستجوی محصول'
      />
      <button
        type='submit'
        aria-label='جستجو'
        className='absolute left-3 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center text-slate-400 hover:text-foreground'
      >
        <Search className='size-5' />
      </button>
    </form>
  )
}

function ShareButton() {
  const [copied, setCopied] = useState(false)

  const share = async () => {
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, url })
      } else {
        await navigator.clipboard.writeText(url)
        setCopied(true)
        setTimeout(() => setCopied(false), 1800)
      }
    } catch {
      /* user cancelled */
    }
  }

  return (
    <button
      type='button'
      onClick={share}
      className='icon-button relative hidden rounded-lg hover:bg-accent sm:grid'
      aria-label={copied ? 'پیوند کپی شد' : 'اشتراک‌گذاری صفحه'}
      title={copied ? 'پیوند کپی شد' : 'اشتراک‌گذاری صفحه'}
    >
      <Share2 className='size-4' />
      {copied && (
        <span
          role='status'
          className='absolute top-full mt-1 whitespace-nowrap rounded bg-foreground px-2 py-1 text-[11px] text-background'
        >
          کپی شد
        </span>
      )}
    </button>
  )
}

function navClass(active: boolean) {
  return [
    'relative flex h-12 items-center whitespace-nowrap text-sm font-medium transition-colors',
    active
      ? 'text-primary after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-primary'
      : 'text-foreground/80 hover:text-primary',
  ].join(' ')
}

function chipClass(active: boolean) {
  return [
    'shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
    active
      ? 'border-primary bg-primary text-primary-foreground'
      : 'border-border bg-background text-foreground hover:bg-accent',
  ].join(' ')
}

function useNavItems() {
  const { user } = useAuth()
  const pathname = usePathname()
  const sort = useSearchParams().get('sort')

  const items: Array<NavLinkItem & { active: boolean }> = [
    { ...categoriesLink, active: isCategoriesActive(pathname, sort) },
    ...primaryLinks.map(l => ({ ...l, active: isLinkActive(l, pathname, sort) })),
  ]
  if (canRegisterShop(user)) {
    items.push({
      ...registerShopLink,
      href: registerShopHref(user),
      active: isLinkActive(registerShopLink, pathname, sort),
    })
  }
  return items
}

/** Desktop second row. */
function PrimaryNavigation() {
  const items = useNavItems()
  return (
    <nav
      aria-label='ناوبری اصلی'
      className='hidden border-t border-border bg-white lg:block'
    >
      <div className='container flex items-center justify-between gap-8'>
        <div className='flex items-center gap-6'>
          {items.map(i => (
            <Link
              key={i.href}
              href={i.href}
              aria-current={i.active ? 'page' : undefined}
              className={navClass(i.active)}
            >
              {i.label}
            </Link>
          ))}
        </div>
        <span className='hidden text-xs text-muted-foreground xl:block'>{SLOGAN}</span>
      </div>
    </nav>
  )
}

/** Mobile shortcuts: scrollable chips so main sections stay reachable without the drawer. */
function MobileShortcuts() {
  const items = useNavItems()
  return (
    <nav
      aria-label='میانبرها'
      className='container flex gap-2 overflow-x-auto pb-3 [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden'
    >
      {items.map(i => (
        <Link
          key={i.href}
          href={i.href}
          aria-current={i.active ? 'page' : undefined}
          className={chipClass(i.active)}
        >
          {i.label}
        </Link>
      ))}
    </nav>
  )
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <header className='sticky top-0 z-0 border-b border-border bg-white'>
        {/* Row 1: brand | search | actions */}
        <div className='container grid grid-cols-[auto_1fr_auto] items-center gap-3 py-3 lg:gap-6'>
          <div className='flex items-center gap-2'>
            <button
              type='button'
              onClick={() => setMobileOpen(true)}
              className='icon-button rounded-lg hover:bg-accent lg:hidden'
              aria-label='باز کردن منو'
              aria-haspopup='dialog'
            >
              <Menu className='size-5' />
            </button>
            <Brand />
          </div>

          <div className='mx-auto hidden w-full max-w-xl md:block'>
            <SearchBar />
          </div>

          <div className='col-start-3 flex items-center gap-1 md:col-start-auto'>
            <ShareButton />
            <AccountMenu />
          </div>
        </div>

        {/* Row 1b (mobile only): search gets its own row */}
        <div className='container pb-3 md:hidden'>
          <SearchBar />
        </div>

        <Suspense fallback={null}>
          <MobileShortcuts />
          <PrimaryNavigation />
        </Suspense>
      </header>

      <MobileNavigationDrawer
        open={mobileOpen}
        onOpenChange={setMobileOpen}
      />
    </>
  )
}
