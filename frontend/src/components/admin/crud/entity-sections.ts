import type { EntityKey } from '@/lib/admin-data'

export const ENTITY_SECTIONS: Record<string, [EntityKey, string]> = {
  users: ['users', 'همه کاربران'],
  sellers: ['sellers', 'مدیریت فروشندگان'],
  shops: ['shops', 'مدیریت فروشگاه‌ها'],
  'seller-applications': ['applications', 'درخواست‌های ثبت فروشگاه'],
  products: ['products', 'مدیریت محصولات'],
  categories: ['categories', 'دسته‌بندی‌ها'],
  brands: ['brands', 'مدیریت برندها'],
  offers: ['offers', 'پیشنهادهای فروش و قیمت‌ها'],
  reviews: ['reviews', 'نظرات و گزارش‌ها'],
  content: ['content', 'مدیریت محتوا'],
  admins: ['admins', 'مدیران سیستم'],
  tickets: ['tickets', 'تیکت‌های پشتیبانی'],
}

export const DEFAULT_SECTION: [EntityKey, string] = ['products', 'مدیریت محصولات']
