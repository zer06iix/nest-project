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
  value: number | null
  secondary?: string
  delta: number | null
  good: 'up' | 'down'
  href: string
  demo?: boolean
}

export type AttentionItem = {
  key: string
  count: number
  label: string
  href: string
  demo?: boolean
}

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

export type HealthState = { ok: boolean; label: string }
export type Health = { platform: HealthState; analytics: HealthState; syncedAgo: string }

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
  sample: {
    growth: Record<GrowthMetric, GrowthSeries>
    categories: CategoryRow[]
    activity: ActivityItem[]
    shops: ShopRow[]
  } | null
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

const ACTIVITY: ActivityItem[] = [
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
  {
    id: 'a6',
    title: 'نظر جدید ثبت شد',
    desc: 'یک نظر درباره AirPods Pro 2 منتظر تأیید است',
    time: '۳ ساعت پیش',
    kind: 'product',
    important: false,
    tone: 'orange',
    href: ROUTES.reviews,
  },
  {
    id: 'a7',
    title: 'پیشنهاد جدید ثبت شد',
    desc: 'ایمالز قیمت iPhone 15 Pro Max را به‌روزرسانی کرد',
    time: '۴ ساعت پیش',
    kind: 'price',
    important: false,
    tone: 'red',
    href: ROUTES.offers,
  },
  {
    id: 'a8',
    title: 'کاربر جدید ثبت‌نام کرد',
    desc: 'علی احمدی به روک‌تین پیوست',
    time: '۵ ساعت پیش',
    kind: 'user',
    important: false,
    tone: 'blue',
    href: ROUTES.users,
  },
]

export const DEMO_STATS: RealStats = {
  sellers: 128,
  activeSellers: 96,
  pendingSellerApplications: 4,
  activeOffers: 412,
  pendingReviews: 9,
}

export function buildOverview(
  range: RangeKey,
  stats: RealStats | null,
  demo = false
): OverviewData {
  const seed = SEED[range]
  const live = stats !== null
  const delta = (value: number) => (demo && live ? value : null)

  const kpis: Kpi[] = [
    {
      key: 'sellers',
      label: 'فروشندگان فعال',
      value: live ? stats.activeSellers : null,
      secondary: live ? `از ${fmt(stats.sellers)} فروشنده` : undefined,
      delta: delta(3 + rnd(seed, 1) * 10),
      good: 'up',
      href: ROUTES.sellers,
      demo,
    },
    {
      key: 'applications',
      label: 'درخواست‌های فروشگاه در انتظار',
      value: live ? stats.pendingSellerApplications : null,
      delta: delta(-10 + rnd(seed, 2) * 30),
      good: 'down',
      href: ROUTES.applications,
      demo,
    },
    {
      key: 'reviews',
      label: 'نظرات در انتظار تأیید',
      value: live ? stats.pendingReviews : null,
      delta: delta(-10 + rnd(seed, 3) * 30),
      good: 'down',
      href: ROUTES.reviews,
      demo,
    },
    {
      key: 'offers',
      label: 'تخفیف‌های فعال',
      value: live ? stats.activeOffers : null,
      delta: delta(2 + rnd(seed, 4) * 12),
      good: 'up',
      href: ROUTES.offers,
      demo,
    },
  ]

  if (demo) {
    kpis.push({
      key: 'products',
      label: 'محصولات فعال',
      value: 9340,
      secondary: `${fmt(112)} بدون قیمت`,
      delta: 4 + rnd(seed, 5) * 10,
      good: 'up',
      href: ROUTES.products,
      demo: true,
    })
  }

  const attention: AttentionItem[] = [
    {
      key: 'apps',
      count: live ? stats.pendingSellerApplications : 0,
      label: 'درخواست فروشگاه در انتظار بررسی',
      href: ROUTES.applications,
      demo,
    },
    {
      key: 'reviews',
      count: live ? stats.pendingReviews : 0,
      label: 'نظر در انتظار تأیید',
      href: ROUTES.reviews,
      demo,
    },
  ]

  if (demo) {
    attention.push(
      { key: 'reported', count: 3, label: 'محصول گزارش‌شده', href: ROUTES.products, demo: true },
      {
        key: 'prices',
        count: 7,
        label: 'تغییر قیمت غیرعادی در ۲۴ ساعت گذشته',
        href: ROUTES.priceHistory,
        demo: true,
      }
    )
  }

  return {
    health: {
      platform: { ok: true, label: 'پایدار' },
      analytics: live ? { ok: true, label: 'در دسترس' } : { ok: false, label: 'در دسترس نیست' },
      syncedAgo: demo ? 'آخرین به‌روزرسانی قیمت ۴ دقیقه پیش' : '',
    },
    kpis,
    attention,
    sample: demo
      ? {
          growth: {
            users: growthSeries(range, 'users'),
            shops: growthSeries(range, 'shops'),
            clicks: growthSeries(range, 'clicks'),
          },
          categories: CATEGORIES,
          activity: ACTIVITY,
          shops: SHOPS,
        }
      : null,
  }
}
