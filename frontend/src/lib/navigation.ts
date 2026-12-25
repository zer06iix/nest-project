import { ROLE_LABELS, Role, isAdminConsoleRole, isStaffRole, parseRole } from '@rookteen/shared'

export interface NavLinkItem {
  label: string
  href: string
  path: string
  sort?: string
}

export const ACCOUNT_HREF = '/account'
export const ADMIN_HREF = '/admin'

export const primaryLinks: NavLinkItem[] = [
  { label: 'محصولات پرفروش', href: '/search?sort=popular', path: '/search', sort: 'popular' },
  { label: 'فروشگاه‌های برتر', href: '/#top-shops', path: '/#top-shops' },
]

export const registerShopLink: NavLinkItem = {
  label: 'ثبت فروشگاه',
  href: '/register-shop',
  path: '/register-shop',
}

export const categoriesLink: NavLinkItem = {
  label: 'دسته‌بندی کالاها',
  href: '/search',
  path: '/search',
}

export const SLOGAN = 'مقایسه کن، هوشمندانه انتخاب کن'

export function roleLabel(role: unknown, isSeller = false): string {
  if (isSeller && !isStaffRole(role)) return 'فروشنده'
  return ROLE_LABELS[parseRole(role, Role.USER)]
}

export function canRegisterShop(
  user: { role?: unknown } | null | undefined,
  isSeller = false
): boolean {
  if (!user) return true
  if (isSeller || user.role === Role.SELLER) return false
  return !isAdminConsoleRole(user.role)
}

export function registerShopHref(user: { role?: unknown } | null | undefined): string {
  return user ? '/seller/register' : '/register-shop'
}

export function adminHrefForRole(role: unknown): string {
  if (role === Role.SUPPORT) return '/admin/tickets'
  if (role === Role.CATALOG_MANAGER) return '/admin/products'
  return ADMIN_HREF
}

export function isLinkActive(item: NavLinkItem, pathname: string, sort: string | null): boolean {
  if (item.path.includes('#')) return false
  const onPath = pathname === item.path || pathname.startsWith(`${item.path}/`)
  if (!onPath) return false
  if (item.sort) return sort === item.sort
  return true
}

export function isCategoriesActive(pathname: string, sort: string | null): boolean {
  return pathname === '/search' && sort !== 'popular'
}

export function initialOf(name: string | undefined | null): string {
  const trimmed = (name ?? '').trim()
  return trimmed ? Array.from(trimmed)[0] : '؟'
}
