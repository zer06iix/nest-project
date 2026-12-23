'use client'

import Link from 'next/link'
import { Search, Store, Tag, Trophy, TrendingUp, X } from 'lucide-react'
import { motion, AnimatePresence, type Variants } from 'framer-motion'
import { categories } from '@/lib/mock-data'
import { useAuth } from '@/lib/auth'
import {
  canRegisterShop,
  categoriesLink,
  primaryLinks,
  registerShopHref,
  registerShopLink,
} from '@/lib/navigation'
import { AccountSection } from '@/components/site/account-menu'
import { Sheet, SheetClose, SheetContent, SheetTitle } from '@/components/ui/sheet'

const item =
  'flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm text-foreground transition-colors hover:bg-accent'

// ─── Drawer slide (from right → left, ends on the right side) ───────────────
const drawerVariants: Variants = {
  hidden: {
    x: '100%', // completely off-screen to the right
    opacity: 0.8,
  },
  visible: {
    x: 0, // fully visible, sitting on the right side
    opacity: 1,
    transition: { type: 'spring' as const, stiffness: 320, damping: 32, mass: 0.8 },
  },
  exit: {
    x: '100%', // slides back out to the right
    opacity: 0.8,
    transition: { duration: 0.25, ease: [0.4, 0, 0.2, 1] as const },
  },
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05, delayChildren: 0.12 } },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, x: 16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring' as const, stiffness: 300, damping: 24 },
  },
}

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as const } },
}

const categoryItemVariants: Variants = {
  hidden: { opacity: 0, x: 10 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring' as const, stiffness: 340, damping: 26 },
  },
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <motion.section
      className='py-2'
      variants={sectionVariants}
    >
      <h3 className='px-3 pb-1 text-[11px] font-semibold text-muted-foreground'>{title}</h3>
      <div className='flex flex-col'>{children}</div>
    </motion.section>
  )
}

export function MobileNavigationDrawer({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const { user, isSeller } = useAuth()
  const close = () => onOpenChange(false)
  const icons = [TrendingUp, Trophy]

  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
    >
      <SheetContent
        // Remove side prop completely – it is causing conflicts
        className={`
          fixed inset-y-0 right-0 left-auto z-50
          flex w-[85vw] max-w-sm flex-col gap-0 p-0
          border-l border-border bg-background shadow-xl
          !translate-x-0
        `}
      >
        <AnimatePresence mode='wait'>
          {open && (
            <motion.div
              key='drawer'
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 36, mass: 0.85 }}
              className='flex h-full w-full flex-col'
            >
              {/* Header */}
              <div className='flex shrink-0 items-center justify-between border-b border-border px-4 py-3'>
                <SheetTitle className='text-sm font-bold'>منو</SheetTitle>
                <SheetClose
                  aria-label='بستن منو'
                  className='flex size-9 items-center justify-center rounded-md hover:bg-accent'
                >
                  <X className='size-4' />
                </SheetClose>
              </div>

              {/* Scrollable content */}
              <div className='min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-2'>
                <motion.div
                  variants={containerVariants}
                  initial='hidden'
                  animate='visible'
                >
                  <Section title='اکتشاف و جستجو'>
                    <motion.div variants={itemVariants}>
                      <Link
                        href='/search'
                        onClick={close}
                        className={item}
                      >
                        <Search className='size-4 text-muted-foreground' /> جستجوی محصولات
                      </Link>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                      <Link
                        href={categoriesLink.href}
                        onClick={close}
                        className={item}
                      >
                        <Tag className='size-4 text-muted-foreground' /> {categoriesLink.label}
                      </Link>
                    </motion.div>

                    <motion.div
                      className='ms-4 border-s border-border ps-2'
                      variants={containerVariants}
                    >
                      {categories.map(c => (
                        <motion.div
                          key={c.id}
                          variants={categoryItemVariants}
                        >
                          <Link
                            href={`/search?category=${c.id}`}
                            onClick={close}
                            className='flex min-h-10 items-center rounded-lg px-3 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground'
                          >
                            {c.name}
                          </Link>
                        </motion.div>
                      ))}
                    </motion.div>
                  </Section>

                  <Section title='بازار'>
                    {primaryLinks.map((l, i) => {
                      const Icon = icons[i] ?? Store
                      return (
                        <motion.div
                          key={l.href}
                          variants={itemVariants}
                        >
                          <Link
                            href={l.href}
                            onClick={close}
                            className={item}
                          >
                            <Icon className='size-4 text-muted-foreground' /> {l.label}
                          </Link>
                        </motion.div>
                      )
                    })}

                    {canRegisterShop(user, isSeller) && (
                      <motion.div variants={itemVariants}>
                        <Link
                          href={registerShopHref(user)}
                          onClick={close}
                          className={item}
                        >
                          <Store className='size-4 text-muted-foreground' />{' '}
                          {registerShopLink.label}
                        </Link>
                      </motion.div>
                    )}
                  </Section>
                </motion.div>
              </div>

              {/* Footer */}
              <div className='shrink-0 border-t border-border bg-background px-3 py-2'>
                <h3 className='px-3 pb-1 text-[11px] font-semibold text-muted-foreground'>
                  حساب کاربری
                </h3>
                <AccountSection onNavigate={close} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </SheetContent>
    </Sheet>
  )
}