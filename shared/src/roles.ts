export enum Role {
  OWNER = 'owner',
  USER = 'user',
  ADMIN = 'admin',
}

export const ROLES: Role[] = [Role.USER, Role.ADMIN, Role.OWNER]

export const STAFF_ROLES: Role[] = [Role.ADMIN, Role.OWNER]

export const ROLE_LABELS: Record<Role, string> = {
  [Role.USER]: 'کاربر',
  [Role.ADMIN]: 'مدیر سیستم',
  [Role.OWNER]: 'مالک',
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

export function hasRole(role: unknown, required: Role | Role[]): boolean {
  if (!isRole(role)) return false
  const roles = Array.isArray(required) ? required : [required]
  return roles.some(item => (item === Role.ADMIN ? isStaffRole(role) : item === role))
}
