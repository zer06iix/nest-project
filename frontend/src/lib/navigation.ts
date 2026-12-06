export interface NavLinkItem {
  label: string
  href: string
  /** pathname used to detect the active state */
  path: string
  /** optional ?sort= value that must match for the item to be active */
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

// Matches backend Role enum: owner | user | admin
const userRoleLabels: Record<string, string> = {
  admin: 'مدیر سیستم',
  owner: 'فروشنده',
  user: 'کاربر',
}

export function roleLabel(role: unknown): string {
  return userRoleLabels[String(role)] ?? 'کاربر'
}

export function isAdminRole(role: unknown): boolean {
  return String(role) === 'admin'
}

/** Everyone except existing shop owners can register a shop. */
export function canRegisterShop(user: { role?: unknown } | null | undefined): boolean {
  return !user || String(user.role) === 'user'
}

/** Signed-in users apply through the seller flow; guests go to the public page. */
export function registerShopHref(user: { role?: unknown } | null | undefined): string {
  return user ? '/seller/register' : '/register-shop'
}

export function isLinkActive(
  item: NavLinkItem,
  pathname: string,
  sort: string | null
): boolean {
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
