import type { LucideIcon } from 'lucide-react'
import {
  Activity,
  BarChart3,
  Boxes,
  CircleDollarSign,
  ClipboardList,
  FileText,
  LayoutDashboard,
  MessageSquareText,
  Package,
  Settings,
  Store,
  Tag,
  TrendingUp,
  UserCog,
  Users,
} from 'lucide-react'

export interface AdminNavItem {
  label: string
  href: string
  /** permission key checked against `permissions[role]` (or ALWAYS_ALLOWED) */
  key: string
  icon: LucideIcon
  /** key into the `badges` map passed to SidebarNav */
  badgeKey?: string
}

export interface AdminNavGroup {
  label: string
  items: AdminNavItem[]
}

export const adminNavGroups: AdminNavGroup[] = [
  {
    label: 'نمای کلی',
    items: [
      { label: 'نمای کلی', href: '/admin', key: 'dashboard', icon: LayoutDashboard },
      { label: 'گزارش‌های تحلیلی', href: '/admin/analytics', key: 'analytics', icon: BarChart3 },
    ],
  },
  {
    label: 'کاربران و فروشندگان',
    items: [
      { label: 'همه کاربران', href: '/admin/users', key: 'users', icon: Users },
      { label: 'فروشندگان', href: '/admin/sellers', key: 'sellers', icon: Store },
      { label: 'مدیران سیستم', href: '/admin/admins', key: 'admins', icon: UserCog },
    ],
  },
  {
    label: 'بازار و محصولات',
    items: [
      { label: 'همه فروشگاه‌ها', href: '/admin/shops', key: 'shops', icon: Store },
      {
        label: 'درخواست‌های ثبت فروشگاه',
        href: '/admin/seller-applications',
        key: 'applications',
        icon: ClipboardList,
        badgeKey: 'applications',
      },
      { label: 'همه محصولات', href: '/admin/products', key: 'products', icon: Package },
      { label: 'دسته‌بندی‌ها', href: '/admin/categories', key: 'categories', icon: Boxes },
      { label: 'برندها', href: '/admin/brands', key: 'brands', icon: Tag },
    ],
  },
  {
    label: 'قیمت و فروش',
    items: [
      { label: 'پیشنهادهای فروش', href: '/admin/offers', key: 'offers', icon: CircleDollarSign },
      { label: 'تغییرات قیمت', href: '/admin/price-history', key: 'offers', icon: TrendingUp },
    ],
  },
  {
    label: 'محتوا و نظارت',
    items: [
      { label: 'بنرها و صفحات', href: '/admin/content', key: 'content', icon: FileText },
      { label: 'نظرات و امتیازها', href: '/admin/reviews', key: 'reviews', icon: MessageSquareText },
    ],
  },
  {
    label: 'سیستم و گزارش‌ها',
    items: [
      { label: 'گزارش‌های مالی', href: '/admin/financial', key: 'financial', icon: CircleDollarSign },
      { label: 'تنظیمات عمومی', href: '/admin/settings', key: 'settings', icon: Settings },
      { label: 'گزارش فعالیت مدیران', href: '/admin/audit-logs', key: 'audit', icon: Activity },
    ],
  },
]

// Sections every admin can see; everything else is checked against `permissions`
export const ALWAYS_ALLOWED = ['dashboard', 'analytics', 'financial', 'settings', 'audit']

/** Active on exact match, or on nested routes. `/admin` itself only matches exactly. */
export function isAdminItemActive(href: string, pathname: string): boolean {
  if (href === '/admin') return pathname === '/admin'
  return pathname === href || pathname.startsWith(`${href}/`)
}
