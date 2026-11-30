'use client'

import { useEffect, useState } from 'react'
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
      .catch(() => setOverview(null))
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
        <div className='mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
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
          <div className='mb-6 grid gap-6'>
            <PurchaseFunnelCard />
          </div>
          <div className='grid gap-6 lg:grid-cols-2'>
            <MarketActivityCard />
            <PriceGapCard />
          </div>
        </>
      )}
    </AdminFrame>
  )
}
