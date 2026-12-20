'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Check, Eye, Search, X } from 'lucide-react'
import { toast } from 'sonner'
import { AdminFrame } from '@/components/admin/layout'
import { CrudPagination } from '@/components/admin/crud/crud-pagination'
import { CARD } from '@/components/admin/overview/theme'
import { PageHeading } from '@/components/admin/shared/page-heading'
import { Segmented } from '@/components/admin/shared/segmented'
import { StatTile } from '@/components/admin/shared/stat-tile'
import {
  fetchSellerApplications,
  updateSellerApplication,
  type SellerApplication,
} from '@/lib/admin-api'
import { useIsDemo } from '@/lib/auth'
import { notifyDemo } from '@/lib/notify'
import { cn } from '@/lib/utils'

type StatusFilter = '' | 'pending' | 'approved' | 'rejected'
type DecisionStatus = 'approved' | 'rejected'
type DialogState = { app: SellerApplication; mode: 'details' | 'approve' | 'reject' } | null
type Counts = { pending: number; approved: number; rejected: number }

const PAGE_SIZE = 20

const STATUS_LABEL: Record<string, string> = {
  pending: 'در انتظار بررسی',
  approved: 'تأیید شده',
  rejected: 'رد شده',
}

const STATUS_TONE: Record<string, string> = {
  pending: 'border-[#f1dfc2] bg-[#fbf3e6] text-[#8a5a12]',
  approved: 'border-[#cce6db] bg-[#eef8f3] text-[#2f8f6b]',
  rejected: 'border-[#f2d0d7] bg-[#fdf2f4] text-[#a52f47]',
}

const DEMO_APPLICATIONS: SellerApplication[] = [
  {
    id: 'demo-app-1',
    userId: 'demo-user-1',
    shopName: 'فروشگاه دیجیتال آریا',
    websiteUrl: 'https://example.com',
    contactPhone: '09123456789',
    category: 'کالای دیجیتال',
    productCount: '100',
    description: 'فروش لوازم دیجیتال و جانبی',
    status: 'pending',
    createdAt: '2026-12-19T09:30:00.000Z',
    updatedAt: '2026-12-19T09:30:00.000Z',
  },
  {
    id: 'demo-app-2',
    userId: 'demo-user-2',
    shopName: 'خانه مدرن',
    websiteUrl: 'https://example.org',
    contactPhone: '09121112233',
    category: 'خانه و آشپزخانه',
    productCount: '240',
    description: 'لوازم خانگی و دکوراسیون',
    status: 'approved',
    createdAt: '2026-12-10T12:00:00.000Z',
    updatedAt: '2026-12-11T12:00:00.000Z',
  },
  {
    id: 'demo-app-3',
    userId: 'demo-user-3',
    shopName: 'پوشاک ترمه',
    websiteUrl: null,
    contactPhone: '09351234567',
    category: 'پوشاک',
    productCount: '60',
    description: 'پوشاک سنتی و مدرن',
    status: 'rejected',
    createdAt: '2026-12-05T08:00:00.000Z',
    updatedAt: '2026-12-06T08:00:00.000Z',
  },
]

function formatDate(value: string | null | undefined) {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date)
}

function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold',
        STATUS_TONE[status] ?? STATUS_TONE.rejected
      )}
    >
      {STATUS_LABEL[status] ?? status}
    </span>
  )
}

function DetailRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className='flex flex-col gap-1 border-b border-[#f1e9e6] py-3 last:border-0 sm:flex-row sm:items-start sm:gap-4'>
      <span className='w-36 shrink-0 text-xs font-medium text-[#7a6f74]'>{label}</span>
      <span className='min-w-0 flex-1 break-words text-sm text-[#241d20]'>{value || '—'}</span>
    </div>
  )
}

function ReviewDialog({
  state,
  acting,
  onClose,
  onMode,
  onDecide,
}: {
  state: NonNullable<DialogState>
  acting: boolean
  onClose: () => void
  onMode: (mode: 'details' | 'approve' | 'reject') => void
  onDecide: (app: SellerApplication, status: DecisionStatus) => void
}) {
  const { app, mode } = state
  const pending = app.status === 'pending'

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center p-4'>
      <div
        className='absolute inset-0 bg-black/40 backdrop-blur-sm'
        onClick={acting ? undefined : onClose}
        aria-hidden='true'
      />
      <div
        role='dialog'
        aria-modal='true'
        aria-labelledby='application-dialog-title'
        className='relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#eadfdb] bg-white p-6 shadow-lg'
      >
        <button
          type='button'
          aria-label='بستن'
          disabled={acting}
          onClick={onClose}
          className='absolute left-3 top-3 flex size-8 items-center justify-center rounded-lg text-[#6b6065] hover:bg-[#faf6f4]'
        >
          <X className='size-4' />
        </button>

        <div className='flex flex-wrap items-center gap-3'>
          <h3
            id='application-dialog-title'
            className='text-lg font-bold text-[#241d20]'
          >
            {mode === 'approve'
              ? 'تأیید درخواست'
              : mode === 'reject'
                ? 'رد درخواست'
                : 'جزئیات درخواست'}
          </h3>
          <StatusBadge status={app.status} />
        </div>

        {mode === 'details' ? (
          <div className='mt-4'>
            <DetailRow
              label='نام فروشگاه'
              value={app.shopName}
            />
            <DetailRow
              label='شماره تماس'
              value={<bdi dir='ltr'>{app.contactPhone}</bdi>}
            />
            <DetailRow
              label='آدرس وب‌سایت'
              value={
                app.websiteUrl ? (
                  <a
                    href={app.websiteUrl}
                    target='_blank'
                    rel='noreferrer noopener'
                    className='text-[#a52f47] hover:underline'
                  >
                    <bdi dir='ltr'>{app.websiteUrl}</bdi>
                  </a>
                ) : null
              }
            />
            <DetailRow
              label='دسته‌بندی فعالیت'
              value={app.category}
            />
            <DetailRow
              label='تعداد محصولات'
              value={app.productCount}
            />
            <DetailRow
              label='توضیحات'
              value={app.description}
            />
            <DetailRow
              label='شناسه کاربر'
              value={<bdi dir='ltr'>{app.userId}</bdi>}
            />
            <DetailRow
              label='تاریخ ثبت'
              value={formatDate(app.createdAt)}
            />
            <DetailRow
              label='آخرین به‌روزرسانی'
              value={formatDate(app.updatedAt)}
            />
          </div>
        ) : (
          <p className='mt-4 text-sm leading-7 text-[#5f5559]'>
            {mode === 'approve'
              ? `آیا از تأیید درخواست «${app.shopName}» مطمئن هستید؟`
              : `آیا از رد درخواست «${app.shopName}» مطمئن هستید؟`}
          </p>
        )}

        <div className='mt-6 flex flex-wrap items-center justify-end gap-2'>
          {mode === 'details' ? (
            <>
              <button
                type='button'
                onClick={onClose}
                className='rounded-xl border border-[#eadfdb] bg-white px-4 py-2 text-sm font-medium text-[#241d20] hover:bg-[#faf6f4]'
              >
                بستن
              </button>
              {pending && (
                <>
                  <button
                    type='button'
                    onClick={() => onMode('reject')}
                    className='rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-100'
                  >
                    رد درخواست
                  </button>
                  <button
                    type='button'
                    onClick={() => onMode('approve')}
                    className='rounded-xl bg-[#a52f47] px-4 py-2 text-sm font-medium text-white hover:bg-[#8e263b]'
                  >
                    تأیید درخواست
                  </button>
                </>
              )}
            </>
          ) : (
            <>
              <button
                type='button'
                disabled={acting}
                onClick={() => onMode('details')}
                className='rounded-xl border border-[#eadfdb] bg-white px-4 py-2 text-sm font-medium text-[#241d20] hover:bg-[#faf6f4] disabled:opacity-50'
              >
                بازگشت
              </button>
              <button
                type='button'
                disabled={acting}
                onClick={() => onDecide(app, mode === 'approve' ? 'approved' : 'rejected')}
                className={cn(
                  'rounded-xl px-4 py-2 text-sm font-medium text-white disabled:opacity-50',
                  mode === 'approve'
                    ? 'bg-[#2f8f6b] hover:bg-[#277a5b]'
                    : 'bg-[#a52f47] hover:bg-[#8e263b]'
                )}
              >
                {acting ? 'در حال ثبت...' : mode === 'approve' ? 'تأیید نهایی' : 'رد نهایی'}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export function SellerApplicationsPage() {
  const isDemo = useIsDemo()
  const [status, setStatus] = useState<StatusFilter>('pending')
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [page, setPage] = useState(1)
  const [items, setItems] = useState<SellerApplication[]>([])
  const [total, setTotal] = useState(0)
  const [counts, setCounts] = useState<Counts>({ pending: 0, approved: 0, rejected: 0 })
  const [loading, setLoading] = useState(true)
  const [dialog, setDialog] = useState<DialogState>(null)
  const [acting, setActing] = useState(false)
  const requestId = useRef(0)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(search.trim())
      setPage(1)
    }, 350)
    return () => window.clearTimeout(timer)
  }, [search])

  const loadCounts = useCallback(async () => {
    if (isDemo) {
      setCounts({
        pending: DEMO_APPLICATIONS.filter(a => a.status === 'pending').length,
        approved: DEMO_APPLICATIONS.filter(a => a.status === 'approved').length,
        rejected: DEMO_APPLICATIONS.filter(a => a.status === 'rejected').length,
      })
      return
    }

    try {
      const [pending, approved, rejected] = await Promise.all([
        fetchSellerApplications({ page: 1, limit: 1, status: 'pending' }),
        fetchSellerApplications({ page: 1, limit: 1, status: 'approved' }),
        fetchSellerApplications({ page: 1, limit: 1, status: 'rejected' }),
      ])
      setCounts({
        pending: pending.total ?? 0,
        approved: approved.total ?? 0,
        rejected: rejected.total ?? 0,
      })
    } catch {
      // Counts are informational; the list itself reports load errors.
    }
  }, [isDemo])

  const load = useCallback(async () => {
    const id = ++requestId.current
    setLoading(true)

    if (isDemo) {
      const q = debouncedSearch.toLowerCase()
      const filtered = DEMO_APPLICATIONS.filter(
        a =>
          (!status || a.status === status) &&
          (!q || `${a.shopName} ${a.contactPhone ?? ''}`.toLowerCase().includes(q))
      )
      setItems(filtered)
      setTotal(filtered.length)
      setLoading(false)
      return
    }

    try {
      const data = await fetchSellerApplications({
        page,
        limit: PAGE_SIZE,
        search: debouncedSearch || undefined,
        status: status || undefined,
      })
      if (id !== requestId.current) return
      setItems(data.items ?? [])
      setTotal(data.total ?? 0)
    } catch (err) {
      if (id !== requestId.current) return
      setItems([])
      setTotal(0)
      toast.error(err instanceof Error ? err.message : 'دریافت درخواست‌ها ناموفق بود.', {
        id: 'applications-load-error',
      })
    } finally {
      if (id === requestId.current) setLoading(false)
    }
  }, [isDemo, page, debouncedSearch, status])

  useEffect(() => {
    void load()
  }, [load])

  useEffect(() => {
    void loadCounts()
  }, [loadCounts])

  useEffect(() => {
    if (!dialog) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !acting) setDialog(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [dialog, acting])

  const decide = async (app: SellerApplication, next: DecisionStatus) => {
    if (isDemo) {
      notifyDemo()
      return
    }

    setActing(true)
    try {
      await updateSellerApplication(app.id, { status: next })
      toast.success(next === 'approved' ? 'درخواست با موفقیت تأیید شد.' : 'درخواست رد شد.', {
        id: 'application-decision',
      })
      setDialog(null)
      await Promise.all([load(), loadCounts()])
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'ثبت تصمیم انجام نشد. دوباره تلاش کنید.', {
        id: 'application-decision-error',
      })
    } finally {
      setActing(false)
    }
  }

  const changeStatus = (value: StatusFilter) => {
    setStatus(value)
    setPage(1)
  }

  const allCount = counts.pending + counts.approved + counts.rejected

  return (
    <AdminFrame title='درخواست‌های فروشندگی'>
      <div className='mx-auto flex max-w-[1500px] flex-col gap-6 px-4 py-6 md:px-8 md:py-8'>
        <PageHeading
          eyebrow='بررسی درخواست‌ها'
          title='درخواست‌های فروشندگی'
          description='بررسی و مدیریت درخواست‌های ثبت‌شده'
        />

        <div className='grid gap-4 sm:grid-cols-3'>
          <StatTile
            label='در انتظار بررسی'
            value={counts.pending}
            hint='نیازمند تصمیم'
            hintClassName='text-[#8a5a12]'
          />
          <StatTile
            label='تأیید شده'
            value={counts.approved}
            hint='فروشندگان پذیرفته‌شده'
          />
          <StatTile
            label='رد شده'
            value={counts.rejected}
            hint='درخواست‌های ردشده'
            hintClassName='text-[#a52f47]'
          />
        </div>

        <div className={cn(CARD, 'overflow-hidden')}>
          <div className='flex flex-col gap-3 border-b border-[#eadfdb] px-5 py-4 lg:flex-row lg:items-center lg:justify-between'>
            <div className='relative w-full lg:w-80'>
              <Search
                className='pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-[#7a6f74]'
                aria-hidden
              />
              <input
                className='h-10 w-full rounded-xl border border-[#eadfdb] bg-[#faf6f4]/60 ps-9 pe-3 text-sm text-[#241d20] outline-none transition-colors placeholder:text-[#7a6f74] focus:border-[#a52f47] focus:bg-white focus:ring-1 focus:ring-[#a52f47]/30'
                placeholder='جستجوی نام فروشگاه یا شماره تماس...'
                aria-label='جستجوی درخواست‌ها'
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <div className='overflow-x-auto'>
              <Segmented<StatusFilter>
                value={status}
                onChange={changeStatus}
                options={[
                  {
                    value: 'pending',
                    label: `در انتظار (${counts.pending.toLocaleString('fa-IR')})`,
                  },
                  {
                    value: 'approved',
                    label: `تأیید شده (${counts.approved.toLocaleString('fa-IR')})`,
                  },
                  {
                    value: 'rejected',
                    label: `رد شده (${counts.rejected.toLocaleString('fa-IR')})`,
                  },
                  { value: '', label: `همه (${allCount.toLocaleString('fa-IR')})` },
                ]}
              />
            </div>
          </div>

          {loading ? (
            <div className='flex h-64 items-center justify-center text-sm text-[#7a6f74]'>
              در حال بارگذاری...
            </div>
          ) : items.length === 0 ? (
            <div className='flex h-64 items-center justify-center px-4 text-center text-sm text-[#7a6f74]'>
              درخواستی برای نمایش یافت نشد.
            </div>
          ) : (
            <ul className='divide-y divide-[#eadfdb]/70'>
              {items.map(app => (
                <li
                  key={app.id}
                  className='flex flex-col gap-4 px-5 py-4 transition-colors hover:bg-[#fffaf9] md:flex-row md:items-center'
                >
                  <span className='flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#fff0ed] text-base font-bold text-[#a52f47]'>
                    {Array.from(app.shopName)[0] ?? '؟'}
                  </span>
                  <div className='min-w-0 flex-1'>
                    <div className='flex flex-wrap items-center gap-2'>
                      <b className='text-sm font-bold text-[#241d20]'>{app.shopName}</b>
                      <StatusBadge status={app.status} />
                    </div>
                    <p className='mt-1 text-xs text-[#5f5559]'>
                      <bdi dir='ltr'>{app.contactPhone ?? 'بدون شماره تماس'}</bdi>
                      {' · '}
                      {app.category ?? 'بدون دسته‌بندی'}
                    </p>
                    <p className='mt-0.5 text-xs text-[#7a6f74]'>
                      تعداد محصولات:{' '}
                      {app.productCount ? Number(app.productCount).toLocaleString('fa-IR') : '—'}
                      {' · '}
                      {formatDate(app.createdAt)}
                    </p>
                  </div>
                  <div className='flex flex-wrap items-center gap-2'>
                    <button
                      type='button'
                      onClick={() => setDialog({ app, mode: 'details' })}
                      className='inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#eadfdb] bg-white px-3 text-xs font-medium text-[#241d20] hover:bg-[#faf6f4]'
                    >
                      <Eye className='size-4' /> جزئیات
                    </button>
                    {app.status === 'pending' && (
                      <>
                        <button
                          type='button'
                          onClick={() => setDialog({ app, mode: 'approve' })}
                          className='inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#2f8f6b] px-3 text-xs font-medium text-white hover:bg-[#277a5b]'
                        >
                          <Check className='size-4' /> تأیید درخواست
                        </button>
                        <button
                          type='button'
                          onClick={() => setDialog({ app, mode: 'reject' })}
                          className='inline-flex h-9 items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 text-xs font-medium text-red-700 hover:bg-red-100'
                        >
                          <X className='size-4' /> رد درخواست
                        </button>
                      </>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}

          <CrudPagination
            shown={items.length}
            total={total}
            page={page}
            limit={PAGE_SIZE}
            onPageChange={setPage}
          />
        </div>
      </div>

      {dialog && (
        <ReviewDialog
          state={dialog}
          acting={acting}
          onClose={() => setDialog(null)}
          onMode={mode => setDialog({ app: dialog.app, mode })}
          onDecide={decide}
        />
      )}
    </AdminFrame>
  )
}
