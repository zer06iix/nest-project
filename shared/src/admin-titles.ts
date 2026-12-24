export const ADMIN_TITLES = [
  'super_admin',
  'admin',
  'product_manager',
  'seller_manager',
  'support_manager',
  'analyst',
] as const

export type AdminTitle = (typeof ADMIN_TITLES)[number]

export const ADMIN_TITLE_LABELS: Record<AdminTitle, string> = {
  super_admin: 'مدیر ارشد',
  admin: 'مدیر',
  product_manager: 'مدیر محصولات',
  seller_manager: 'مدیر فروشندگان',
  support_manager: 'مدیر پشتیبانی',
  analyst: 'تحلیل‌گر',
}
