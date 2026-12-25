export enum Role {
  OWNER = 'owner',
  USER = 'user',
  ADMIN = 'admin',
  SELLER = 'seller',
  SUPPORT = 'support',
  CATALOG_MANAGER = 'catalog_manager',
}

export const ROLES: Role[] = [
  Role.USER,
  Role.SELLER,
  Role.SUPPORT,
  Role.CATALOG_MANAGER,
  Role.ADMIN,
  Role.OWNER,
]

export const STAFF_ROLES: Role[] = [Role.ADMIN, Role.OWNER]

export const ROLE_LABELS: Record<Role, string> = {
  [Role.USER]: 'کاربر',
  [Role.ADMIN]: 'مدیر سیستم',
  [Role.OWNER]: 'مالک',
  [Role.SELLER]: 'فروشنده',
  [Role.SUPPORT]: 'پشتیبانی',
  [Role.CATALOG_MANAGER]: 'مدیر کاتالوگ',
}

export function isRole(value: unknown): value is Role {
  return typeof value === 'string' && (ROLES as string[]).includes(value)
}

export function parseRole(value: unknown, fallback: Role = Role.USER): Role {
  return isRole(value) ? value : fallback
}

export function isStaffRole(role: unknown): boolean {
  return isRole(role) && STAFF_ROLES.includes(role)
}

export function isAdminConsoleRole(role: unknown): boolean {
  return (
    isStaffRole(role) || role === Role.SUPPORT || role === Role.CATALOG_MANAGER
  )
}

export function hasRole(role: unknown, required: Role | Role[]): boolean {
  if (!isRole(role)) return false
  const roles = Array.isArray(required) ? required : [required]
  return roles.some(item => (item === Role.ADMIN ? isStaffRole(role) : item === role))
}
