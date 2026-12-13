'use client'

import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { AdminFrame } from '@/components/admin/layout'
import { PageHeading } from '@/components/admin/shared/page-heading'
import { PageLoading } from '@/components/admin/shared/page-loading'
import { StatTile } from '@/components/admin/shared/stat-tile'
import { TimeRangeSelect } from '@/components/admin/shared/time-range-select'
import { fetchAnalyticsOverview, type AnalyticsOverview } from '@/lib/admin-api'
import { useIsDemo } from '@/lib/auth'
import { DEMO_ANALYTICS } from '@/lib/admin-demo'
import { MarketActivityCard } from './market-activity-card'
import { PriceGapCard } from './price-gap-card'
import { PurchaseFunnelCard } from './purchase-funnel-card'

const RANGE_OPTIONS = [
  { label: '۳۰ روز گذشته', value: '۳۰ روز گذشته' },
  { label: '۹۰ روز گذشته', value: '۹۰ روز گذشته' },
]

export function AnalyticsPage() {
  const isDemo = useIsDemo()
  const [range, setRange] = useState('۳۰ روز گذشته')
  const [overview, setOverview] = useState<AnalyticsOverview | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)

    if (isDemo) {
      setOverview(DEMO_ANALYTICS)
      setLoading(false)
      return
    }

    fetchAnalyticsOverview()
      .then(setOverview)
      .catch(() => {
        setOverview(null)
        toast.error('دریافت گزارش‌های تحلیلی ناموفق بود.', { id: 'analytics-load-error' })
      })
      .finally(() => setLoading(false))
  }, [isDemo])

  if (loading) return <PageLoading title='گزارش‌های تحلیلی' />

  const tiles = overview
    ? [
        {
          label: 'فروشندگان در انتظار',
          value: overview.sellersByStatus.find(seller => seller.status === 'pending')?.count ?? 0,
          hint: 'در انتظار بررسی',
        },
        {
          label: 'فروشندگان فعال',
          value: overview.sellersByStatus.find(seller => seller.status === 'active')?.count ?? 0,
          hint: 'در حال فعالیت',
        },
        {
          label: 'درخواست‌های فروشنده',
          value:
            overview.applicationsByStatus.find(application => application.status === 'pending')
              ?.count ?? 0,
          hint: 'در انتظار بررسی',
        },
        {
          label: 'نظرات در انتظار',
          value: overview.reviewsByStatus.find(review => review.status === 'pending')?.count ?? 0,
          hint: 'در انتظار بررسی',
        },
      ]
    : []

  return (
    <AdminFrame title='گزارش‌های تحلیلی'>
      <div className='mx-auto flex max-w-[1500px] flex-col gap-6 px-4 py-6 md:px-8 md:py-8'>
        <PageHeading
          eyebrow='هوش تجاری'
          title='تحلیل عملکرد بازار'
          description='داده‌های رفتاری و عملیاتی بازار؛ خروجی خرید قطعی نیست.'
          action={
            <TimeRangeSelect
              value={range}
              onChange={setRange}
              options={RANGE_OPTIONS}
            />
          }
        />

        {overview && (
          <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
            {tiles.map(tile => (
              <StatTile
                key={tile.label}
                {...tile}
              />
            ))}
          </div>
        )}

        {isDemo && (
          <>
            <PurchaseFunnelCard />
            <div className='grid gap-6 lg:grid-cols-2'>
              <MarketActivityCard />
              <PriceGapCard />
            </div>
          </>
        )}
      </div>
    </AdminFrame>
  )
}
