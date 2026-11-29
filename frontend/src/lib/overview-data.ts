export type RangeKey = 'today' | '7d' | '30d' | '90d'
export type GrowthMetric = 'users' | 'shops' | 'clicks'

export const RANGES: { value: RangeKey; label: string; phrase: string }[] = [
  { value: 'today', label: 'امروز', phrase: 'امروز' },
  { value: '7d', label: '۷ روز', phrase: 'در ۷ روز گذشته' },
  { value: '30d', label: '۳۰ روز', phrase: 'در ۳۰ روز گذشته' },
  { value: '90d', label: '۹۰ روز', phrase: 'در ۹۰ روز گذشته' },
]

export const ROUTES = {
  users: '/admin/users',
  sellers: '/admin/sellers',
  applications: '/admin/seller-applications',
  reviews: '/admin/reviews',
  offers: '/admin/offers',
  products: '/admin/products',
  shops: '/admin/shops',
  auditLogs: '/admin/audit',
  priceHistory: '/admin/price-history',
} as const

const FA = '۰۱۲۳۴۵۶۷۸۹'
export const faDigits = (s: string | number) => String(s).replace(/\d/g, d => FA[+d])
export const fmt = (n: number) => faDigits(Math.round(n).toLocaleString('en-US')).replace(/,/g, '٬')
export const fmtCompact = (n: number) => {
  if (n >= 1_000_000) return `${faDigits((n / 1_000_000).toFixed(1).replace(/\.0$/, ''))} میلیون`
  if (n >= 1_000) return `${fmt(n / 1_000)} هزار`
  return fmt(n)
}
export const fmtPct = (n: number) => {
  const sign = n > 0 ? '+' : n < 0 ? '−' : ''
  return `${sign}${faDigits(Math.abs(n).toFixed(1))}٪`
}
export const TREND_SUFFIX = 'نسبت به دوره قبل'

export function percentsSumTo100(values: number[]): number[] {
  const total = values.reduce((a, b) => a + b, 0) || 1
  const raw = values.map(v => (v / total) * 100)
  const floors = raw.map(Math.floor)
  let left = 100 - floors.reduce((a, b) => a + b, 0)
  raw
    .map((r, i) => ({ i, rem: r - floors[i] }))
    .sort((a, b) => b.rem - a.rem)
    .forEach(({ i }) => {
      if (left-- > 0) floors[i] += 1
    })
  return floors
}

const SEED: Record<RangeKey, number> = { 'today': 3, '7d': 7, '30d': 11, '90d': 17 }
const rnd = (seed: number, i: number) => {
  const x = Math.sin(seed * 9301 + i * 49297) * 233280
  return x - Math.floor(x)
}

const BUCKETS: Record<RangeKey, { n: number; label: (i: number) => string }> = {
  'today': { n: 24, label: i => `${faDigits(i)}:۰۰` },
  '7d': {
    n: 7,
    label: i => ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه'][i],
  },
  '30d': { n: 30, label: i => faDigits(i + 1) },
  '90d': { n: 13, label: i => `هفته ${faDigits(i + 1)}` },
}

const BASE: Record<GrowthMetric, number> = { users: 140, shops: 6, clicks: 2400 }
const PER_BUCKET: Record<RangeKey, number> = { 'today': 1 / 12, '7d': 1, '30d': 1, '90d': 7 }

export type GrowthPoint = { label: string; current: number; previous: number }
export type GrowthSeries = { points: GrowthPoint[]; delta: number; total: number }

function growthSeries(range: RangeKey, metric: GrowthMetric): GrowthSeries {
  const { n, label } = BUCKETS[range]
  const k = BASE[metric] * PER_BUCKET[range]
  const seed = SEED[range] + metric.length
  const points = Array.from({ length: n }, (_, i) => ({
    label: label(i),
    current: Math.round(k * (0.85 + (i / n) * 0.35 + rnd(seed, i) * 0.25)),
    previous: Math.round(k * (0.8 + (i / n) * 0.25 + rnd(seed + 1, i) * 0.25)),
  }))
  const current = points.reduce((a, p) => a + p.current, 0)
  const previous = points.reduce((a, p) => a + p.previous, 0)
  return { points, total: current, delta: previous ? ((current - previous) / previous) * 100 : 0 }
}

export type Kpi = {
  key: string
  label: string
  value: number
  secondary?: string
  delta: number | null
  good: 'up' | 'down'
  href: string
}

export type AttentionItem = { key: string; count: number; label: string; href: string }

export type ActivityItem = {
  id: string
  title: string
  desc: string
  time: string
  kind: 'shop' | 'product' | 'user' | 'price'
  important: boolean
  tone: 'blue' | 'orange' | 'red' | 'green' | 'purple'
  href: string
}

export type CategoryRow = { name: string; products: number; clicks: number }
export type ShopRow = { name: string; clicks: number; products: number; growth: number }
export type Health = { ok: boolean; label: string; syncedAgo: string }

export type RealStats = {
  sellers: number
  activeSellers: number
  pendingSellerApplications: number
  activeOffers: number
  pendingReviews: number
}

export type OverviewData = {
  health: Health
  kpis: Kpi[]
  attention: AttentionItem[]
  growth: Record<GrowthMetric, GrowthSeries>
  categories: CategoryRow[]
  activity: ActivityItem[]
  shops: ShopRow[]
}

const CATEGORIES: CategoryRow[] = [
  { name: 'کالای دیجیتال', products: 4210, clicks: 52000 },
  { name: 'خانه و آشپزخانه', products: 2300, clicks: 21000 },
  { name: 'پوشاک', products: 1800, clicks: 17500 },
  { name: 'لپ‌تاپ و کامپیوتر', products: 1250, clicks: 24500 },
  { name: 'زیبایی و سلامت', products: 980, clicks: 9100 },
  { name: 'ورزش و سفر', products: 640, clicks: 5200 },
  { name: 'کتاب و لوازم‌التحریر', products: 420, clicks: 2400 },
]

const SHOPS: ShopRow[] = [
  { name: 'دیجی‌کالا', clicks: 284000, products: 41200, growth: 24 },
  { name: 'تکنولایف', clicks: 198000, products: 18400, growth: 18 },
  { name: 'کالاتیک', clicks: 142000, products: 26100, growth: 12 },
  { name: 'ایمالز', clicks: 96000, products: 9800, growth: 9 },
  { name: 'موبایل ۱۴۰', clicks: 74000, products: 7300, growth: 31 },
]

export function buildOverview(range: RangeKey, stats: RealStats): OverviewData {
  const growth = {
    users: growthSeries(range, 'users'),
    shops: growthSeries(range, 'shops'),
    clicks: growthSeries(range, 'clicks'),
  }
  const s = SEED[range]

  return {
    health: {
      ok: true,
      label: 'همه سامانه‌ها پایدار هستند',
      syncedAgo: 'آخرین به‌روزرسانی قیمت ۴ دقیقه پیش',
    },
    kpis: [
      {
        key: 'sellers',
        label: 'فروشندگان فعال',
        value: stats.activeSellers,
        secondary: `از ${fmt(stats.sellers)} فروشنده`,
        delta: 3 + rnd(s, 1) * 10,
        good: 'up',
        href: ROUTES.sellers,
      },
      {
        key: 'applications',
        label: 'درخواست‌های فروشگاه در انتظار',
        value: stats.pendingSellerApplications,
        delta: stats.pendingSellerApplications ? -10 + rnd(s, 2) * 30 : null,
        good: 'down',
        href: ROUTES.applications,
      },
      {
        key: 'reviews',
        label: 'نظرات در انتظار تأیید',
        value: stats.pendingReviews,
        delta: stats.pendingReviews ? -10 + rnd(s, 3) * 30 : null,
        good: 'down',
        href: ROUTES.reviews,
      },
      {
        key: 'offers',
        label: 'تخفیف‌های فعال',
        value: stats.activeOffers,
        delta: 2 + rnd(s, 4) * 12,
        good: 'up',
        href: ROUTES.offers,
      },
      {
        key: 'products',
        label: 'محصولات فعال',
        value: 9340,
        secondary: `${fmt(112)} بدون قیمت`,
        delta: 4 + rnd(s, 5) * 10,
        good: 'up',
        href: ROUTES.products,
      },
    ],
    attention: [
      {
        key: 'apps',
        count: stats.pendingSellerApplications,
        label: 'درخواست فروشگاه در انتظار بررسی',
        href: ROUTES.applications,
      },
      {
        key: 'reviews',
        count: stats.pendingReviews,
        label: 'نظر در انتظار تأیید',
        href: ROUTES.reviews,
      },
      { key: 'reported', count: 3, label: 'محصول گزارش‌شده', href: ROUTES.products },
      {
        key: 'prices',
        count: 7,
        label: 'تغییر قیمت غیرعادی در ۲۴ ساعت گذشته',
        href: ROUTES.priceHistory,
      },
    ],
    growth,
    categories: CATEGORIES,
    shops: SHOPS,
    activity: [
      {
        id: 'a1',
        title: 'کاربر جدید ثبت‌نام کرد',
        desc: 'سارا محمدی به روک‌تین پیوست',
        time: '۲ دقیقه پیش',
        kind: 'user',
        important: false,
        tone: 'blue',
        href: ROUTES.users,
      },
      {
        id: 'a2',
        title: 'درخواست فروشگاه جدید',
        desc: 'فروشگاه دیجیتال آریا منتظر بررسی است',
        time: '۱۸ دقیقه پیش',
        kind: 'shop',
        important: true,
        tone: 'orange',
        href: ROUTES.applications,
      },
      {
        id: 'a3',
        title: 'تغییر قیمت شناسایی شد',
        desc: 'قیمت Galaxy A56 در ۳ فروشگاه تغییر کرد',
        time: '۴۵ دقیقه پیش',
        kind: 'price',
        important: true,
        tone: 'red',
        href: ROUTES.priceHistory,
      },
      {
        id: 'a4',
        title: 'محصول جدید ثبت شد',
        desc: 'MacBook Air M3 به کاتالوگ اضافه شد',
        time: '۱ ساعت پیش',
        kind: 'product',
        important: false,
        tone: 'green',
        href: ROUTES.products,
      },
      {
        id: 'a5',
        title: 'فروشگاه تأیید شد',
        desc: 'تکنولایف نشان تأیید را دریافت کرد',
        time: '۲ ساعت پیش',
        kind: 'shop',
        important: false,
        tone: 'purple',
        href: ROUTES.shops,
      },
    ],
  }
}
