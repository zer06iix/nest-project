'use client'

import { useEffect, useMemo, useState } from 'react'
import { DirectionProvider } from '@base-ui/react/direction-provider'
import { AdminFrame } from '@/components/admin/layout'
import { fetchDashboardStats } from '@/lib/admin-api'
import { useAuth } from '@/lib/auth'
import { buildOverview, type RangeKey, type RealStats } from '@/lib/overview-data'
import { ActivityCard } from './activity-card'
import { AttentionStrip } from './attention-strip'
import { CategoryCard } from './category-card'
import { GrowthCard } from './growth-card'
import { KpiCard } from './kpi-card'
import { OverviewHeader } from './overview-header'
import { OverviewSkeleton } from './overview-skeleton'
import { TopShopsCard } from './top-shops-card'

const EMPTY_STATS: RealStats = {
  sellers: 0,
  activeSellers: 0,
  pendingSellerApplications: 0,
  activeOffers: 0,
  pendingReviews: 0,
}

export function OverviewPage() {
  const { user } = useAuth()
  const [range, setRange] = useState<RangeKey>('30d')
  const [stats, setStats] = useState<RealStats | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    fetchDashboardStats()
      .then(setStats)
      .catch(() => {
        setFailed(true)
        setStats(EMPTY_STATS)
      })
  }, [])

  const data = useMemo(() => (stats ? buildOverview(range, stats) : null), [range, stats])
  const pending = data?.attention.reduce((sum, item) => sum + item.count, 0) ?? 0
  const name = user?.fullName?.split(' ')[0] || 'مدیر'

  return (
    <AdminFrame title='نمای کلی'>
      <DirectionProvider direction='rtl'>
        <div className='min-h-[calc(100vh-57px)] bg-[#faf6f4] text-[#241d20]'>
          <div className='mx-auto flex max-w-[1500px] flex-col gap-5 px-4 py-6 md:px-7 md:py-8'>
            {failed && (
              <p
                role='alert'
                className='rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive'
              >
                دریافت آمار ناموفق بود؛ اعداد واقعی در دسترس نیستند.
              </p>
            )}

            {!data ? (
              <OverviewSkeleton />
            ) : (
              <>
                <OverviewHeader
                  name={name}
                  pending={pending}
                  health={data.health}
                  range={range}
                  onRangeChange={setRange}
                />

                <div className='grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5'>
                  {data.kpis.map(kpi => (
                    <div
                      key={kpi.key}
                      className='last:col-span-2 sm:last:col-span-1'
                    >
                      <KpiCard kpi={kpi} />
                    </div>
                  ))}
                </div>

                <AttentionStrip items={data.attention} />

                <div className='grid gap-5 lg:grid-cols-5'>
                  <GrowthCard
                    range={range}
                    growth={data.growth}
                    className='lg:col-span-3'
                  />
                  <CategoryCard
                    rows={data.categories}
                    className='lg:col-span-2'
                  />
                </div>

                <div className='grid gap-5 lg:grid-cols-2'>
                  <ActivityCard items={data.activity} />
                  <TopShopsCard shops={data.shops} />
                </div>
              </>
            )}
          </div>
        </div>
      </DirectionProvider>
    </AdminFrame>
  )
}
