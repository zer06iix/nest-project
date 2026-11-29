'use client'

import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  Activity,
  BarChart3,
  Boxes,
  CircleDollarSign,
  ClipboardList,
  FileText,
  LayoutDashboard,
  Package,
  Settings,
  ShieldCheck,
  Store,
  Tag,
  TrendingUp,
  Users,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { SidebarGroup, SidebarItem, SidebarMenu } from '@/components/ui/sidebar'
import { permissions, type AdminRole, type EntityKey } from '@/lib/admin-data'

export const navGroups = [
  {
    label: 'داشبورد',
    items: [
      ['نمای کلی', '/admin', 'dashboard', LayoutDashboard],
      ['گزارش‌های تحلیلی', '/admin/analytics', 'analytics', BarChart3],
    ],
  },
  {
    label: 'مدیریت کاربران',
    items: [
      ['همه کاربران', '/admin/users', 'users', Users],
      ['فروشندگان', '/admin/sellers', 'sellers', Store],
      ['مدیران سیستم', '/admin/admins', 'admins', ShieldCheck],
    ],
  },
  {
    label: 'مدیریت فروشگاه‌ها',
    items: [
      ['همه فروشگاه‌ها', '/admin/shops', 'shops', Store],
      ['درخواست‌های ثبت فروشگاه', '/admin/seller-applications', 'applications', ClipboardList],
    ],
  },
  {
    label: 'مدیریت محصولات',
    items: [
      ['همه محصولات', '/admin/products', 'products', Package],
      ['دسته‌بندی‌ها', '/admin/categories', 'categories', Boxes],
      ['برندها', '/admin/brands', 'brands', Tag],
    ],
  },
  {
    label: 'قیمت و پیشنهادها',
    items: [
      ['همه پیشنهادهای فروش', '/admin/offers', 'offers', CircleDollarSign],
      ['تغییرات قیمت', '/admin/price-history', 'offers', TrendingUp],
    ],
  },
  {
    label: 'مدیریت محتوا',
    items: [
      ['بنرها و صفحات', '/admin/content', 'content', FileText],
      ['نظرات و امتیازها', '/admin/reviews', 'reviews', ShieldCheck],
    ],
  },
  {
    label: 'گزارش‌ها و آمار',
    items: [
      ['آمار بازدید', '/admin/analytics', 'analytics', BarChart3],
      ['گزارش‌های مالی', '/admin/financial', 'financial', CircleDollarSign],
    ],
  },
  {
    label: 'تنظیمات',
    items: [
      ['تنظیمات عمومی', '/admin/settings', 'settings', Settings],
      ['گزارش فعالیت مدیران', '/admin/audit-logs', 'audit', Activity],
    ],
  },
] as const

// Sections every admin can see; everything else is checked against `permissions`
const ALWAYS_ALLOWED = ['dashboard', 'analytics', 'financial', 'settings', 'audit']

interface SidebarNavProps {
  collapsed: boolean
  role: AdminRole
}

export function SidebarNav({ collapsed, role }: SidebarNavProps) {
  const pathname = usePathname()

  return (
    <nav className='flex h-full w-full flex-col bg-background/50 transition-colors'>
      <SidebarNavItems
        collapsed={collapsed}
        role={role}
        pathname={pathname}
      />
    </nav>
  )
}

function SidebarNavItems({
  collapsed,
  role,
  pathname,
}: {
  collapsed: boolean
  role: AdminRole
  pathname: string
}) {
  return (
    <div className='flex-1 p-2'>
      {navGroups.map(group => {
        const items = group.items.filter(
          ([, , key]) =>
            ALWAYS_ALLOWED.includes(key) || permissions[role].includes(key as EntityKey)
        )

        if (items.length === 0) return null

        return (
          <div
            key={group.label}
            className='mb-2'
          >
            {!collapsed && (
              <SidebarGroup
                label={group.label}
                className='mb-1 text-xs font-medium uppercase tracking-wider text-sidebar-foreground/60'
              />
            )}
            <SidebarMenu className='space-y-0.5'>
              {items.map(([label, href, key, Icon]) => {
                const badge =
                  key === 'applications' ? (
                    <Badge
                      variant='outline'
                      size='sm'
                    >
                      ۴
                    </Badge>
                  ) : null

                return (
                  <SidebarItem
                    key={href}
                    href={href}
                    label={label}
                    icon={<Icon className='size-4' />}
                    active={pathname === href}
                    badge={badge}
                    collapsed={collapsed}
                  />
                )
              })}
            </SidebarMenu>
            <Separator className='my-1.5 bg-border/40' />
          </div>
        )
      })}
    </div>
  )
}
