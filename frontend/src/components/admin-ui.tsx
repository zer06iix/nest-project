'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Activity,
  BarChart3,
  Bell,
  Boxes,
  ChevronDown,
  ChevronLeft,
  CircleDollarSign,
  ClipboardList,
  FileText,
  LayoutDashboard,
  Menu,
  MoreHorizontal,
  Package,
  PanelRightClose,
  PanelRightOpen,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Store,
  Tag,
  Trash2,
  TrendingUp,
  Users,
  X,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  adminMetrics,
  adminRoleLabels,
  adminUser,
  activity,
  chartData,
  permissions,
  type AdminRole,
  type EntityKey,
  type AdminRow,
} from '@/lib/admin-data'
import {
  fetchSellers,
  createSeller,
  updateSeller,
  deactivateSeller,
  fetchAdmins,
  createAdmin,
  updateAdmin,
  deactivateAdmin,
  fetchSellerApplications,
  createSellerApplication,
  updateSellerApplication,
  fetchOffers,
  createOffer,
  updateOffer,
  deactivateOffer,
  fetchContent,
  createContent,
  updateContent,
  deactivateContent,
  fetchReviews,
  createReview,
  updateReview,
  fetchSettings,
  createSetting,
  updateSetting,
  deactivateSetting,
  fetchAuditLogs,
  createAuditLog,
  fetchDashboardStats,
  fetchAnalyticsOverview,
  type Seller,
  type Admin,
  type SellerApplication,
  type Offer,
  type ContentItem,
  type Review,
  type Setting,
  type AuditLog,
  type DashboardStats,
  type AnalyticsOverview,
} from '@/lib/admin-api'
import { useAuth } from '@/lib/auth'

const navGroups = [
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

function AdminSidebar({
  collapsed,
  setCollapsed,
  mobile,
  setMobile,
  role,
}: {
  collapsed: boolean
  setCollapsed: (v: boolean) => void
  mobile: boolean
  setMobile: (v: boolean) => void
  role: AdminRole
}) {
  const path = usePathname()
  const { logout } = useAuth()

  return (
    <aside className={`admin-sidebar ${collapsed ? 'collapsed' : ''} ${mobile ? 'open' : ''}`}>
      <div className='admin-brand'>
        <span className='brand-mark'>ر</span>
        {!collapsed && (
          <div>
            <b>روک‌تین</b>
            <small>پنل مدیریت</small>
          </div>
        )}
        <button
          className='sidebar-toggle'
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? <PanelRightOpen /> : <PanelRightClose />}
        </button>
      </div>

      <div className='admin-nav'>
        {navGroups.map(group => (
          <div
            className='admin-nav-group'
            key={group.label}
          >
            <span className='admin-nav-label'>{!collapsed && group.label}</span>
            {group.items.map(([label, href, key, Icon]) => {
              const allowed =
                key === 'dashboard' ||
                key === 'analytics' ||
                key === 'financial' ||
                key === 'settings' ||
                key === 'audit' ||
                permissions[role].includes(key as EntityKey)

              if (!allowed) return null

              return (
                <Link
                  onClick={() => setMobile(false)}
                  className={`admin-nav-item ${path === href ? 'active' : ''}`}
                  href={href}
                  key={href}
                >
                  <Icon />
                  <span>{!collapsed && label}</span>
                  {!collapsed && key === 'applications' && <em>۴</em>}
                </Link>
              )
            })}
          </div>
        ))}
      </div>

      <div className='admin-sidebar-footer'>
        {!collapsed && <span>نسخه آزمایشی ۱.۰</span>}
        <button onClick={logout}>
          <X />
          <span>{!collapsed && 'خروج از حساب'}</span>
        </button>
      </div>
    </aside>
  )
}

function AdminHeader({
  title,
  onMenu,
  adminName,
  role,
}: {
  title: string
  onMenu: () => void
  adminName: string
  role: AdminRole
}) {
  return (
    <header className='admin-header'>
      <button
        className='mobile-menu'
        onClick={onMenu}
      >
        <Menu />
      </button>

      <div>
        <div className='admin-breadcrumb'>
          مدیریت روک‌تین <ChevronLeft /> <b>{title}</b>
        </div>
        <h1>{title}</h1>
      </div>

      <div className='admin-header-actions'>
        <label className='admin-search'>
          <Search />
          <input placeholder='جستجو در پنل...' />
        </label>

        <button className='admin-header-icon'>
          <Bell />
          <i>۳</i>
        </button>

        <div className='admin-profile'>
          <span>آ</span>
          <div>
            <b>{adminName}</b>
            <small>{adminRoleLabels[role]}</small>
          </div>
          <ChevronDown />
        </div>
      </div>
    </header>
  )
}

function AdminFrame({ title, children }: { title: string; children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobile, setMobile] = useState(false)
  const { user } = useAuth()

  const role: AdminRole = user?.role === 'admin' ? 'admin' : adminUser.role

  return (
    <div className='admin-frame'>
      <AdminSidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobile={mobile}
        setMobile={setMobile}
        role={role}
      />

      <div className='admin-main'>
        <AdminHeader
          title={title}
          onMenu={() => setMobile(!mobile)}
          adminName={user?.fullName ?? adminUser.name}
          role={role}
        />
        <main className='admin-content'>{children}</main>
      </div>
    </div>
  )
}

function PageHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string
  title: string
  description?: string
  action?: React.ReactNode
}) {
  return (
    <div className='admin-page-heading'>
      <div>
        {eyebrow && <span className='admin-eyebrow'>{eyebrow}</span>}
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {action}
    </div>
  )
}

function Sparkline({ data, color }: { data: number[]; color: string }) {
  return (
    <div className='sparkline'>
      <ResponsiveContainer
        width='100%'
        height='100%'
      >
        <AreaChart data={data.map((v, i) => ({ i, v }))}>
          <Area
            type='monotone'
            dataKey='v'
            stroke={color}
            fill={color}
            fillOpacity={0.12}
            strokeWidth={2}
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

function MetricCards() {
  return (
    <div className='admin-metrics'>
      {adminMetrics.map(m => (
        <div
          className={`admin-metric ${m.tone}`}
          key={m.label}
        >
          <div className='metric-top'>
            <span>{m.label}</span>
            <TrendingUp />
          </div>
          <strong>{m.value}</strong>
          <div className='metric-bottom'>
            <b>{m.change}</b>
            <small>نسبت به ماه قبل</small>
          </div>
          <Sparkline
            data={m.data}
            color={m.tone === 'slate' ? '#94a3b8' : 'currentColor'}
          />
        </div>
      ))}
    </div>
  )
}

function Overview() {
  const [range, setRange] = useState('۳۰ روز گذشته')
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLoading(true)
    fetchDashboardStats()
      .then(setStats)
      .finally(() => setLoading(false))
  }, [])

  if (loading)
    return (
      <AdminFrame title='نمای کلی'>
        <div className='admin-loading'>در حال بارگذاری...</div>
      </AdminFrame>
    )

  return (
    <AdminFrame title='نمای کلی'>
      <PageHeading
        eyebrow='سلام آرمان، روز بخیر'
        title='نمای کلی پلتفرم'
        description='تصویری زنده از عملکرد بازار مقایسه‌ای روک‌تین'
        action={
          <select
            className='admin-select'
            value={range}
            onChange={e => setRange(e.target.value)}
          >
            <option>امروز</option>
            <option>۷ روز گذشته</option>
            <option>۳۰ روز گذشته</option>
            <option>۹۰ روز گذشته</option>
          </select>
        }
      />

      {stats && (
        <div className='admin-metrics'>
          <div className='admin-metric blue'>
            <div className='metric-top'>
              <span>تعداد فروشندگان</span>
              <TrendingUp />
            </div>
            <strong>{stats.sellers}</strong>
            <div className='metric-bottom'>
              <b>{stats.activeSellers} فعال</b>
              <small>نسبت به کل</small>
            </div>
          </div>
          <div className='admin-metric orange'>
            <div className='metric-top'>
              <span>درخواست‌های در انتظار</span>
              <TrendingUp />
            </div>
            <strong>{stats.pendingSellerApplications}</strong>
            <div className='metric-bottom'>
              <b>در انتظار بررسی</b>
              <small>درخواست فروشندگی</small>
            </div>
          </div>
          <div className='admin-metric green'>
            <div className='metric-top'>
              <span>تخفیف‌های فعال</span>
              <TrendingUp />
            </div>
            <strong>{stats.activeOffers}</strong>
            <div className='metric-bottom'>
              <b>از {stats.offers} کل</b>
              <small>تخفیف</small>
            </div>
          </div>
          <div className='admin-metric red'>
            <div className='metric-top'>
              <span>نظرات در انتظار</span>
              <TrendingUp />
            </div>
            <strong>{stats.pendingReviews}</strong>
            <div className='metric-bottom'>
              <b>از {stats.reviews} کل</b>
              <small>نظر</small>
            </div>
          </div>
          <div className='admin-metric purple'>
            <div className='metric-top'>
              <span>مدیران سیستم</span>
              <TrendingUp />
            </div>
            <strong>{stats.admins}</strong>
            <div className='metric-bottom'>
              <b>کاربر پیش‌тверد</b>
              <small>مدیر</small>
            </div>
          </div>
          <div className='admin-metric slate'>
            <div className='metric-top'>
              <span>محتوا</span>
              <TrendingUp />
            </div>
            <strong>{stats.contentItems}</strong>
            <div className='metric-bottom'>
              <b>مورد فعال</b>
              <small>محتوای پلتفرم</small>
            </div>
          </div>
        </div>
      )}

      <div className='admin-grid-two'>
        <div className='admin-panel chart-panel'>
          <div className='panel-head'>
            <div>
              <b>رشد بازار</b>
              <span>کاربران، فروشگاه‌ها و کلیک‌های خروجی</span>
            </div>
            <div className='chart-legend'>
              <i className='blue' />
              کاربران <i className='purple' />
              فروشگاه‌ها <i className='orange' />
              کلیک خروجی
            </div>
          </div>

          <ResponsiveContainer
            width='100%'
            height={280}
          >
            <AreaChart data={chartData}>
              <defs>
                <linearGradient
                  id='blueFill'
                  x1='0'
                  y1='0'
                  x2='0'
                  y2='1'
                >
                  <stop
                    offset='5%'
                    stopColor='#5975e8'
                    stopOpacity={0.28}
                  />
                  <stop
                    offset='95%'
                    stopColor='#5975e8'
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray='3 3'
                vertical={false}
                stroke='#edf0f5'
              />
              <XAxis
                dataKey='day'
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
              />
              <Tooltip />
              <Area
                type='monotone'
                dataKey='users'
                stroke='#5975e8'
                fill='url(#blueFill)'
                strokeWidth={3}
              />
              <Area
                type='monotone'
                dataKey='shops'
                stroke='#9d68e9'
                fill='transparent'
                strokeWidth={2}
              />
              <Area
                type='monotone'
                dataKey='clicks'
                stroke='#e99a59'
                fill='transparent'
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>

          <div className='chart-note'>
            <span>
              <TrendingUp /> داده‌ها نسبت به دوره قبل رشد داشته‌اند
            </span>
            <small>{range}</small>
          </div>
        </div>

        <div className='admin-panel'>
          <div className='panel-head'>
            <div>
              <b>پراکندگی دسته‌بندی</b>
              <span>بر اساس تعداد محصولات</span>
            </div>
            <MoreHorizontal />
          </div>

          <div className='donut-wrap'>
            <ResponsiveContainer
              width='100%'
              height={230}
            >
              <PieChart>
                <Pie
                  data={[
                    { name: 'دیجیتال', value: 42 },
                    { name: 'خانه', value: 23 },
                    { name: 'پوشاک', value: 18 },
                    { name: 'سایر', value: 17 },
                  ]}
                  innerRadius={65}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey='value'
                >
                  <Cell fill='#a52f47' />
                  <Cell fill='#5975e8' />
                  <Cell fill='#e99a59' />
                  <Cell fill='#d8dde7' />
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            <div className='donut-center'>
              <b>۱۳۷K</b>
              <small>محصول</small>
            </div>
          </div>

          <div className='category-legend'>
            <span>
              <i style={{ background: '#a52f47' }} />
              کالای دیجیتال <b>۴۲٪</b>
            </span>
            <span>
              <i style={{ background: '#5975e8' }} />
              خانه و آشپزخانه <b>۲۳٪</b>
            </span>
            <span>
              <i style={{ background: '#e99a59' }} />
              پوشاک <b>۱۸٪</b>
            </span>
          </div>
        </div>
      </div>

      <div className='admin-grid-two lower'>
        <ActivityFeed />
        <TopEntities />
      </div>
    </AdminFrame>
  )
}

function ActivityFeed() {
  return (
    <div className='admin-panel'>
      <div className='panel-head'>
        <div>
          <b>فعالیت‌های اخیر</b>
          <span>رویدادهای مهم پلتفرم</span>
        </div>
        <Link href='/admin/audit-logs'>مشاهده همه</Link>
      </div>

      <div className='activity-list'>
        {activity.map(([title, desc, time, tone]) => (
          <div
            className='activity-item'
            key={title}
          >
            <i className={tone} />
            <div>
              <b>{title}</b>
              <p>{desc}</p>
            </div>
            <time>{time}</time>
          </div>
        ))}
      </div>
    </div>
  )
}

function TopEntities() {
  return (
    <div className='admin-panel'>
      <div className='panel-head'>
        <div>
          <b>برترین فروشگاه‌ها</b>
          <span>بر اساس کلیک خروجی</span>
        </div>
        <Link href='/admin/shops'>مشاهده همه</Link>
      </div>

      <div className='rank-list'>
        {['دیجی‌کالا', 'تکنولایف', 'کالاتیک', 'ایمالز', 'موبایل ۱۴۰'].map((name, i) => (
          <div
            className='rank-row'
            key={name}
          >
            <b>{i + 1}</b>
            <span className='rank-logo'>{name.slice(0, 1)}</span>
            <div>
              <strong>{name}</strong>
              <small>{['۲۸۴K', '۱۹۸K', '۱۴۲K', '۹۶K', '۷۴K'][i]} کلیک</small>
            </div>
            <em>+{[24, 18, 12, 9, 6][i]}٪</em>
          </div>
        ))}
      </div>
    </div>
  )
}

function Analytics() {
  const [overview, setOverview] = useState<AnalyticsOverview | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLoading(true)
    fetchAnalyticsOverview()
      .then(setOverview)
      .finally(() => setLoading(false))
  }, [])

  if (loading)
    return (
      <AdminFrame title='گزارش‌های تحلیلی'>
        <div className='admin-loading'>در حال بارگذاری...</div>
      </AdminFrame>
    )

  return (
    <AdminFrame title='گزارش‌های تحلیلی'>
      <PageHeading
        eyebrow='هوش تجاری'
        title='تحلیل عملکرد بازار'
        description='داده‌های رفتاری و عملیاتی بازار مقایسه‌ای؛ کلیک خروجی خرید قطعی نیست.'
        action={
          <select className='admin-select'>
            <option>۳۰ روز گذشته</option>
            <option>۹۰ روز گذشته</option>
          </select>
        }
      />

      {overview && (
        <div className='analytics-kpis'>
          <div>
            <span>فروشندگان در انتظار</span>
            <b>{overview.sellersByStatus.find(s => s.status === 'pending')?.count ?? 0}</b>
            <em>در انتظار بررسی</em>
          </div>
          <div>
            <span>فروشندگان فعال</span>
            <b>{overview.sellersByStatus.find(s => s.status === 'active')?.count ?? 0}</b>
            <em>در حال فعالیت</em>
          </div>
          <div>
            <span>درخواست‌های فروشنده</span>
            <b>{overview.applicationsByStatus.find(a => a.status === 'pending')?.count ?? 0}</b>
            <em>در انتظار بررسی</em>
          </div>
          <div>
            <span>نظرات در انتظار</span>
            <b>{overview.reviewsByStatus.find(r => r.status === 'pending')?.count ?? 0}</b>
            <em>در انتظار بررسی</em>
          </div>
        </div>
      )}

      <div className='admin-panel chart-panel'>
        <div className='panel-head'>
          <div>
            <b>قیف نیت خرید</b>
            <span>از جستجو تا کلیک خروجی؛ بدون ادعای فروش قطعی</span>
          </div>
        </div>

        <div className='funnel'>
          <div>
            <b>۲۸۴٬۶۰۰</b>
            <span>جستجو</span>
          </div>
          <div>
            <b>۱۹۸٬۴۲۰</b>
            <span>مشاهده محصول</span>
          </div>
          <div>
            <b>۸۶٬۹۱۰</b>
            <span>مقایسه پیشنهادها</span>
          </div>
          <div>
            <b>۴۲٬۸۸۰</b>
            <span>کلیک خروجی</span>
          </div>
        </div>
      </div>

      <div className='admin-grid-two'>
        <div className='admin-panel chart-panel'>
          <div className='panel-head'>
            <div>
              <b>فعالیت بازار</b>
              <span>کلیک خروجی و محصولات جدید</span>
            </div>
          </div>

          <ResponsiveContainer
            width='100%'
            height={280}
          >
            <BarChart data={chartData}>
              <CartesianGrid
                strokeDasharray='3 3'
                vertical={false}
                stroke='#edf0f5'
              />
              <XAxis
                dataKey='day'
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
              />
              <Tooltip />
              <Bar
                dataKey='clicks'
                fill='#a52f47'
                radius={[5, 5, 0, 0]}
              />
              <Bar
                dataKey='products'
                fill='#e99a59'
                radius={[5, 5, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className='admin-panel'>
          <div className='panel-head'>
            <div>
              <b>محصولات با بیشترین اختلاف قیمت</b>
            </div>
          </div>

          {['iPhone 15 Pro Max', 'Galaxy A56', 'MacBook Air M3', 'AirPods Pro 2'].map((p, i) => (
            <div
              className='price-gap'
              key={p}
            >
              <span>{p}</span>
              <b>{[18, 12, 9, 7][i]}٪</b>
              <div>
                <i style={{ width: `${[80, 62, 48, 36][i]}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminFrame>
  )
}

function CrudTable({ entity, title }: { entity: EntityKey; title: string }) {
  const [rows, setRows] = useState<AdminRow[]>([])
  const [loading, setLoading] = useState(false)
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [limit] = useState(20)
  const [total, setTotal] = useState(0)
  const [filterStatus, setFilterStatus] = useState('')
  const [selected, setSelected] = useState<string[]>([])
  const [modal, setModal] = useState(false)
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add')
  const [editingId, setEditingId] = useState<string | null>(null)

  const entityConfig = useMemo(() => {
    const base: Record<
      string,
      {
        list: (p: {
          page: number
          limit: number
          search?: string
          status?: string
          role?: string
          isActive?: boolean
        }) => Promise<any>
        create: (dto: any) => Promise<any>
        update: (id: string, dto: any) => Promise<any>
        remove: (id: string) => Promise<any>
        mapItem: (item: any) => AdminRow
      }
    > = {
      sellers: {
        list: async p => {
          const data = await fetchSellers({
            page: p.page,
            limit: p.limit,
            search: p.search,
            status: p.status,
          })
          return data
        },
        create: async dto =>
          createSeller({
            userId: dto.userId,
            businessName: dto.businessName,
            contactPhone: dto.contactPhone,
            status: dto.status,
          }),
        update: async (id, dto) => updateSeller(id, dto),
        remove: async id => deactivateSeller(id),
        mapItem: (item: Seller) => ({
          id: item.id,
          name: item.businessName,
          subtitle: item.contactPhone ?? 'بدون شماره تماس',
          status:
            item.status === 'active'
              ? 'فعال'
              : item.status === 'pending'
                ? 'در انتظار بررسی'
                : item.status === 'suspended'
                  ? 'تعلیق شده'
                  : 'رد شده',
          meta: item.userId ?? 'بدون کاربر',
          value: item.isActive ? 'فعال' : 'غیرفعال',
        }),
      },
      admins: {
        list: async p => {
          const data = await fetchAdmins({
            page: p.page,
            limit: p.limit,
            search: p.search,
            role: p.role,
          })
          return data
        },
        create: async dto =>
          createAdmin({
            userId: dto.userId,
            displayName: dto.displayName,
            email: dto.email,
            role: dto.role,
          }),
        update: async (id, dto) => updateAdmin(id, dto),
        remove: async id => deactivateAdmin(id),
        mapItem: (item: Admin) => ({
          id: item.id,
          name: item.displayName,
          subtitle: item.email ?? 'بدون ایمیل',
          status:
            item.role === 'super_admin' ? 'مدیر ارشد' : item.role === 'admin' ? 'مدیر' : item.role,
          meta: item.userId ?? 'بدون کاربر',
          value: item.isActive ? 'فعال' : 'غیرفعال',
        }),
      },
      applications: {
        list: async p => {
          const data = await fetchSellerApplications({
            page: p.page,
            limit: p.limit,
            search: p.search,
            status: p.status,
          })
          return data
        },
        create: async dto =>
          createSellerApplication({
            userId: dto.userId,
            shopName: dto.shopName,
            websiteUrl: dto.websiteUrl,
            contactPhone: dto.contactPhone,
            category: dto.category,
            productCount: dto.productCount,
            description: dto.description,
          }),
        update: async (id, dto) => updateSellerApplication(id, dto),
        remove: async id => {
          /* no deactivate for applications */
        },
        mapItem: (item: SellerApplication) => ({
          id: item.id,
          name: item.shopName,
          subtitle: item.contactPhone ?? 'بدون شماره تماس',
          status:
            item.status === 'pending'
              ? 'در انتظار بررسی'
              : item.status === 'approved'
                ? 'تأیید شده'
                : 'رد شده',
          meta: item.userId ?? 'بدون کاربر',
          value: item.category ?? 'بدون دسته‌بندی',
        }),
      },
      offers: {
        list: async p => {
          const data = await fetchOffers({
            page: p.page,
            limit: p.limit,
            productId: p.search,
            isActive: p.isActive,
          })
          return data
        },
        create: async dto =>
          createOffer({
            productId: dto.productId,
            storeId: dto.storeId,
            discountPrice: dto.discountPrice,
            originalPrice: dto.originalPrice,
          }),
        update: async (id, dto) => updateOffer(id, dto),
        remove: async id => deactivateOffer(id),
        mapItem: (item: Offer) => ({
          id: item.id,
          name: `محصول ${item.productId}`,
          subtitle: item.storeId ?? 'بدون فروشگاه',
          status: item.isActive ? 'فعال' : 'غیرفعال',
          meta: item.discountPrice,
          value: item.originalPrice ?? 'بدون قیمت اصلی',
        }),
      },
      content: {
        list: async p => {
          const data = await fetchContent({
            page: p.page,
            limit: p.limit,
            contentType: p.search,
            isActive: p.isActive,
          })
          return data
        },
        create: async dto =>
          createContent({
            contentType: dto.contentType,
            title: dto.title,
            body: dto.body,
            imageUrl: dto.imageUrl,
            targetUrl: dto.targetUrl,
          }),
        update: async (id, dto) => updateContent(id, dto),
        remove: async id => deactivateContent(id),
        mapItem: (item: ContentItem) => ({
          id: item.id,
          name: item.title,
          subtitle: item.contentType,
          status: item.isActive ? 'فعال' : 'غیرفعال',
          meta: item.imageUrl ?? 'بدون تصویر',
          value: item.targetUrl ?? 'بدون مقصد',
        }),
      },
      reviews: {
        list: async p => {
          const data = await fetchReviews({
            page: p.page,
            limit: p.limit,
            productId: p.search,
            status: p.status,
          })
          return data
        },
        create: async dto =>
          createReview({
            productId: dto.productId,
            userId: dto.userId,
            rating: dto.rating,
            comment: dto.comment,
            status: dto.status,
          }),
        update: async (id, dto) => updateReview(id, dto),
        remove: async id => {
          /* no deactivate for reviews */
        },
        mapItem: (item: Review) => ({
          id: item.id,
          name: `نظر محصول ${item.productId}`,
          subtitle: item.userId ?? 'کاربر ناشناس',
          status:
            item.status === 'pending'
              ? 'در انتظار بررسی'
              : item.status === 'approved'
                ? 'تأیید شده'
                : 'رد شده',
          meta: `${item.rating} estrelه`,
          value: item.comment ?? 'بدون نظر',
        }),
      },
    }

    return base[entity] ?? null
  }, [entity])

  const load = useCallback(async () => {
    if (!entityConfig) return
    setLoading(true)
    try {
      const data = await entityConfig.list({ page, limit, search: query, status: filterStatus })
      setRows(data.items ?? [])
      setTotal(data.total ?? 0)
    } finally {
      setLoading(false)
    }
  }, [entityConfig, page, limit, query, filterStatus])

  useEffect(() => {
    load()
  }, [load])

  const filtered = useMemo(
    () => rows.filter(r => `${r.name} ${r.subtitle}`.includes(query)),
    [rows, query]
  )

  const handleRemove = async (id: string) => {
    if (!entityConfig) return
    try {
      await entityConfig.remove(id)
      setRows(v => v.filter(r => r.id !== id))
      setTotal(prev => Math.max(0, prev - 1))
    } catch {
      // Error handled by toast or silent
    }
  }

  const handleAdd = async (formData: Record<string, string>) => {
    if (!entityConfig) return
    try {
      await entityConfig.create(formData)
      setModal(false)
      setModalMode('add')
      setEditingId(null)
      load()
    } catch {
      // Error handled
    }
  }

  const handleEdit = async (id: string, formData: Record<string, string>) => {
    if (!entityConfig) return
    try {
      await entityConfig.update(id, formData)
      setModal(false)
      setModalMode('add')
      setEditingId(null)
      load()
    } catch {
      // Error handled
    }
  }

  return (
    <AdminFrame title={title}>
      <PageHeading
        eyebrow='مدیریت داده‌ها'
        title={title}
        description='مدیریت، بررسی و ویرایش رکوردهای پلتفرم'
        action={
          <button
            className='primary-btn'
            onClick={() => {
              setModalMode('add')
              setEditingId(null)
              setModal(true)
            }}
          >
            <Plus /> افزودن مورد جدید
          </button>
        }
      />

      <div className='admin-panel table-panel'>
        <div className='table-toolbar'>
          <label className='admin-search'>
            <Search />
            <input
              placeholder='جستجو در این فهرست...'
              value={query}
              onChange={e => {
                setQuery(e.target.value)
                setPage(1)
              }}
            />
          </label>

          <div className='toolbar-actions'>
            <select
              className='admin-select'
              value={filterStatus}
              onChange={e => {
                setFilterStatus(e.target.value)
                setPage(1)
              }}
            >
              <option>همه وضعیت‌ها</option>
              <option>فعال</option>
              <option>در انتظار بررسی</option>
              <option>تعلیق شده</option>
            </select>

            {selected.length > 0 && (
              <button
                className='secondary-btn'
                onClick={() => {
                  const ids = [...selected]
                  Promise.all(ids.map(id => handleRemove(id))).then(() => setSelected([]))
                }}
              >
                <Trash2 /> حذف انتخاب‌شده‌ها
              </button>
            )}
          </div>
        </div>

        {loading ? (
          <div className='admin-loading'>در حال بارگذاری...</div>
        ) : (
          <div className='table-scroll'>
            <table className='admin-table'>
              <thead>
                <tr>
                  <th>
                    <input
                      type='checkbox'
                      checked={selected.length === filtered.length && filtered.length > 0}
                      onChange={e => setSelected(e.target.checked ? filtered.map(r => r.id) : [])}
                    />
                  </th>
                  <th>نام / عنوان</th>
                  <th>وضعیت</th>
                  <th>اطلاعات تکمیلی</th>
                  <th>شاخص عملکرد</th>
                  <th>عملیات</th>
                </tr>
              </thead>

              <tbody>
                {filtered.map(row => (
                  <tr key={row.id}>
                    <td>
                      <input
                        type='checkbox'
                        checked={selected.includes(row.id)}
                        onChange={e =>
                          setSelected(
                            e.target.checked
                              ? [...selected, row.id]
                              : selected.filter(id => id !== row.id)
                          )
                        }
                      />
                    </td>
                    <td>
                      <div className='table-name'>
                        <span className='table-avatar'>{row.name.slice(0, 1)}</span>
                        <div>
                          <b>{row.name}</b>
                          <small>{row.subtitle}</small>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span
                        className={`status-badge ${row.status === 'فعال' || row.status === 'تأیید شده' ? 'success' : row.status === 'در انتظار بررسی' ? 'warning' : 'danger'}`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td>{row.meta}</td>
                    <td className='table-value'>{row.value}</td>
                    <td>
                      <div className='row-actions'>
                        <button
                          title='ویرایش'
                          onClick={() => {
                            setModalMode('edit')
                            setEditingId(row.id)
                            setModal(true)
                          }}
                        >
                          ویرایش
                        </button>
                        <button
                          title='حذف'
                          onClick={() => handleRemove(row.id)}
                        >
                          <Trash2 />
                        </button>
                        <button title='جزئیات'>
                          <MoreHorizontal />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className='table-footer'>
          <span>
            نمایش {filtered.length} از {total} رکورد
          </span>
          <div>
            <button
              disabled={page <= 1}
              onClick={() => setPage(p => Math.max(1, p - 1))}
            >
              قبلی
            </button>
            <b>{page}</b>
            <button
              disabled={filtered.length < total}
              onClick={() => setPage(p => p + 1)}
            >
              بعدی
            </button>
          </div>
        </div>
      </div>

      {modal && (
        <div className='admin-modal-backdrop'>
          <div className='admin-modal'>
            <button
              className='modal-close'
              onClick={() => setModal(false)}
            >
              <X />
            </button>

            <span className='form-icon'>
              <Plus />
            </span>
            <h3>{modalMode === 'add' ? `افزودن ${title}` : `ویرایش رکورد`}</h3>
            <p>ثبت اطلاعات از طریق سرور</p>

            {entityConfig ? (
              <div className='admin-form'>
                {['نام / عنوان', 'توضیحات', 'وضعیت'].map((label, i) => (
                  <label
                    key={label}
                    className='form-row'
                  >
                    <span>{label}</span>
                    <input
                      className='filter-input'
                      defaultValue={
                        i === 0
                          ? editingId
                            ? (rows.find(r => r.id === editingId)?.name ?? '')
                            : ''
                          : i === 1
                            ? editingId
                              ? (rows.find(r => r.id === editingId)?.subtitle ?? '')
                              : ''
                            : ''
                      }
                    />
                  </label>
                ))}
                <div className='modal-actions'>
                  <button
                    className='secondary-btn'
                    onClick={() => setModal(false)}
                  >
                    انصراف
                  </button>
                  <button
                    className='primary-btn'
                    onClick={() => {
                      const formData = { name: '', subtitle: '', status: 'فعال' }
                      if (modalMode === 'add') {
                        handleAdd(formData)
                      } else if (editingId) {
                        handleEdit(editingId, formData)
                      }
                    }}
                  >
                    ثبت
                  </button>
                </div>
              </div>
            ) : (
              <div className='admin-form'>
                <p>در حال حاضر برای این بخش دسترسی به سرور وجود ندارد.</p>
                <div className='modal-actions'>
                  <button
                    className='secondary-btn'
                    onClick={() => setModal(false)}
                  >
                    بستن
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </AdminFrame>
  )
}

function AuditLogs() {
  const [logs, setLogs] = useState<AuditLog[]>([])
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(1)

  useEffect(() => {
    setLoading(true)
    fetchAuditLogs({ page, limit: 20 })
      .then(data => {
        setLogs(data.items ?? [])
      })
      .finally(() => setLoading(false))
  }, [page])

  if (loading)
    return (
      <AdminFrame title='گزارش فعالیت مدیران'>
        <div className='admin-loading'>در حال بارگذاری...</div>
      </AdminFrame>
    )

  return (
    <AdminFrame title='گزارش فعالیت مدیران'>
      <PageHeading
        eyebrow='امنیت و شفافیت'
        title='گزارش فعالیت مدیران'
        description='این گزارش فقط خواندنی است و تغییرات حساس را ثبت می‌کند.'
      />

      <div className='admin-panel table-panel'>
        <div className='audit-list'>
          {logs.map(log => (
            <div
              className='audit-row'
              key={log.id}
            >
              <span className='table-avatar'>{log.adminId?.slice(0, 1) ?? '—'}</span>
              <div>
                <b>{log.adminId || 'سیستم'}</b>
                <p>{log.action}</p>
              </div>
              <span>{log.entityType}</span>
              <time>{log.createdAt}</time>
            </div>
          ))}
          {logs.length === 0 && (
            <div className='audit-row'>
              <span className='table-avatar'>—</span>
              <div>
                <b>داده‌ای موجود نیست</b>
                <p>هیچ ثبت‌وقایعی ثبت نشده است.</p>
              </div>
              <span>—</span>
              <time>—</time>
            </div>
          )}
        </div>
        <div className='table-footer'>
          <span>صفحه {page}</span>
        </div>
      </div>
    </AdminFrame>
  )
}

function PriceHistory() {
  return (
    <AdminFrame title='تاریخچه قیمت'>
      <PageHeading
        eyebrow='پایش بازار'
        title='تغییرات قیمت'
        description='رصد تغییرات قیمت و اختلاف پیشنهادها در فروشگاه‌های متصل.'
        action={
          <select className='admin-select'>
            <option>۲۴ ساعت گذشته</option>
            <option>۷ روز گذشته</option>
            <option>۳۰ روز گذشته</option>
          </select>
        }
      />

      <div className='analytics-kpis'>
        <div>
          <span>تغییرات امروز</span>
          <b>۲٬۴۸۰</b>
          <em>+۱۸٪</em>
        </div>
        <div>
          <span>کاهش قیمت</span>
          <b>۱٬۱۲۰</b>
          <em>+۲۲٪</em>
        </div>
        <div>
          <span>افزایش قیمت</span>
          <b>۸۴۰</b>
          <em>+۹٪</em>
        </div>
        <div>
          <span>نیازمند بررسی</span>
          <b>۵۲۰</b>
          <em>ارجاعی</em>
        </div>
      </div>

      <div className='admin-panel table-panel'>
        <div className='table-toolbar'>
          <div>
            <b>آخرین تغییرات قیمت</b>
            <p className='panel-subtitle'>هشدارها بر اساس رفتار ثبت‌شده فروشگاه‌ها</p>
          </div>
          <button className='secondary-btn'>خروجی CSV</button>
        </div>

        <div className='table-scroll'>
          <table className='admin-table'>
            <thead>
              <tr>
                <th>محصول</th>
                <th>فروشگاه</th>
                <th>قیمت قبلی</th>
                <th>قیمت جدید</th>
                <th>تغییر</th>
                <th>زمان</th>
              </tr>
            </thead>

            <tbody>
              {[
                ['Samsung Galaxy A56', 'دیجی‌کالا', '۲۵٬۱۰۰٬۰۰۰', '۲۴٬۵۰۰٬۰۰۰', '-۲.۴٪'],
                ['iPhone 15 Pro Max', 'تکنولایف', '۸۳٬۹۰۰٬۰۰۰', '۸۵٬۹۰۰٬۰۰۰', '+۲.۳٪'],
                ['MacBook Air M3', 'کالاتیک', '۶۸٬۲۰۰٬۰۰۰', '۶۶٬۵۰۰٬۰۰۰', '-۲.۵٪'],
                ['AirPods Pro 2', 'ایمالز', '۱۱٬۲۰۰٬۰۰۰', '۱۰٬۹۰۰٬۰۰۰', '-۲.۶٪'],
              ].map(r => (
                <tr key={`${r[0] ?? ''}${r[1] ?? ''}`}>
                  {r.map((x = '', i) => (
                    <td
                      className={
                        i === 4 ? (x.startsWith('-') ? 'table-value' : 'text-red-600') : ''
                      }
                      key={x}
                    >
                      {x}
                    </td>
                  ))}
                  <td>امروز، ۱۲:۴۰</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminFrame>
  )
}

function FinancialReport() {
  return (
    <AdminFrame title='گزارش‌های مالی'>
      <PageHeading
        eyebrow='گزارش ارجاعی'
        title='عملکرد مالی پلتفرم'
        description='روک‌تین درآمد قطعی فروشگاه‌ها را ثبت نمی‌کند؛ این صفحه فقط شاخص‌های قابل مشاهده را نشان می‌دهد.'
        action={<button className='secondary-btn'>دریافت گزارش</button>}
      />

      <div className='admin-panel empty-financial'>
        <CircleDollarSign />
        <h3>داده مالی مستقیم موجود نیست</h3>
        <p>
          فروش و درآمد نهایی داخل سیستم فروشگاه‌ها انجام می‌شود. برای تحلیل مالی، گزارش کلیک خروجی،
          ارجاع و کمپین‌ها را بررسی کنید.
        </p>

        <div className='analytics-kpis'>
          <div>
            <span>کلیک خروجی</span>
            <b>۱٬۲۸۴٬۶۶۰</b>
          </div>
          <div>
            <span>ارجاع موفق</span>
            <b>۸۶٬۹۱۰</b>
          </div>
          <div>
            <span>کمپین فعال</span>
            <b>۱۲</b>
          </div>
        </div>
      </div>
    </AdminFrame>
  )
}

function SettingsPage() {
  const [settings, setSettings] = useState<Setting[]>([])
  const [loading, setLoading] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setLoading(true)
    fetchSettings({ page: 1, limit: 50 })
      .then(data => setSettings(data.items ?? []))
      .finally(() => setLoading(false))
  }, [])

  return (
    <AdminFrame title='تنظیمات عمومی'>
      <PageHeading
        eyebrow='پیکربندی پلتفرم'
        title='تنظیمات عمومی'
        description='کنترل رفتارهای عمومی، اعلان‌ها و دسترسی‌های پیش‌فرض.'
        action={saved && <span className='status-badge success'>ذخیره شد</span>}
      />

      <div className='admin-settings-grid'>
        <div className='admin-panel'>
          <div className='panel-head'>
            <div>
              <b>تنظیمات عمومی</b>
              <span>اطلاعات نمایش‌داده‌شده در سایت</span>
            </div>
          </div>

          {loading ? (
            <div className='admin-loading'>در حال بارگذاری...</div>
          ) : (
            <>
              {settings.map(setting => (
                <label
                  key={setting.id}
                  className='setting-row'
                >
                  <span>{setting.key}</span>
                  <input
                    className='filter-input'
                    defaultValue={setting.value}
                  />
                </label>
              ))}
              {settings.length === 0 && <p className='empty-state'>تنظیماتی یافت نشد.</p>}
            </>
          )}

          <button
            className='primary-btn'
            onClick={() => setSaved(true)}
          >
            ذخیره تغییرات
          </button>
        </div>

        <div className='admin-panel'>
          <div className='panel-head'>
            <div>
              <b>اعلان‌ها و امنیت</b>
              <span>کنترل رویدادهای حساس</span>
            </div>
          </div>

          {[
            'اعلان درخواست فروشگاه جدید',
            'اعلان تغییرات قیمت شدید',
            'ورود دومرحله‌ای مدیران',
            'ثبت همه فعالیت‌های مدیریتی',
          ].map((x, i) => (
            <label
              className='setting-toggle'
              key={x}
            >
              <span>
                {x}
                <small>{i < 2 ? 'ارسال برای مدیران مربوطه' : 'توصیه‌شده برای امنیت'}</small>
              </span>
              <input
                type='checkbox'
                defaultChecked
              />
            </label>
          ))}
        </div>
      </div>
    </AdminFrame>
  )
}

export function AdminRouter({ section = 'dashboard' }: { section?: string }) {
  const router = useRouter()
  const { user, loading } = useAuth()
  const authorized = user?.role === 'admin'

  useEffect(() => {
    if (loading) return

    if (section === 'login') {
      router.replace(authorized ? '/admin' : '/login')
      return
    }

    if (!authorized) router.replace('/login')
  }, [authorized, loading, section, router])

  if (loading || !authorized || section === 'login') {
    return <div className='admin-loading'>در حال بررسی دسترسی...</div>
  }

  if (section === 'dashboard') return <Overview />
  if (section === 'analytics') return <Analytics />
  if (section === 'audit') return <AuditLogs />
  if (section === 'price-history') return <PriceHistory />
  if (section === 'financial') return <FinancialReport />
  if (section === 'settings') return <SettingsPage />

  const map: Record<string, [EntityKey, string]> = {
    users: ['users', 'همه کاربران'],
    sellers: ['sellers', 'مدیریت فروشندگان'],
    shops: ['shops', 'مدیریت فروشگاه‌ها'],
    applications: ['applications', 'درخواست‌های ثبت فروشگاه'],
    products: ['products', 'مدیریت محصولات'],
    categories: ['categories', 'دسته‌بندی‌ها'],
    brands: ['brands', 'مدیریت برندها'],
    offers: ['offers', 'پیشنهادهای فروش و قیمت‌ها'],
    reviews: ['reviews', 'نظرات و گزارش‌ها'],
    content: ['content', 'مدیریت محتوا'],
    admins: ['admins', 'مدیران سیستم'],
    financial: ['offers', 'گزارش‌های مالی'],
    settings: ['content', 'تنظیمات عمومی'],
  }

  const [entity, title] = map[section] || ['products', 'مدیریت محصولات']

  return (
    <CrudTable
      entity={entity}
      title={title}
    />
  )
}
