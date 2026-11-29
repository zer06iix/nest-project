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

type Status = 'loading' | 'ready' | 'failed'

export function OverviewPage() {
  const { user } = useAuth()
  const [range, setRange] = useState<RangeKey>('30d')
  const [stats, setStats] = useState<RealStats | null>(null)
  const [status, setStatus] = useState<Status>('loading')

  useEffect(() => {
    fetchDashboardStats()
      .then(s => {
        setStats(s)
        setStatus('ready')
      })
      .catch(() => {
        setStats(null)
        setStatus('failed')
      })
  }, [])

  const data = useMemo(
    () => (status === 'loading' ? null : buildOverview(range, stats)),
    [range, stats, status]
  )
  const pending = data?.attention.reduce((sum, item) => sum + (item.demo ? 0 : item.count), 0) ?? 0
  const name = user?.fullName?.split(' ')[0] || 'مدیر'

  return (
    <AdminFrame title='نمای کلی'>
      <DirectionProvider direction='rtl'>
        <div className='min-h-[calc(100vh-57px)] bg-[#faf6f4] text-[#241d20]'>
          <div className='mx-auto flex max-w-[1500px] flex-col gap-6 px-4 py-6 md:px-8 md:py-8'>
            {status === 'failed' && (
              <p
                role='alert'
                className='rounded-xl bg-destructive/10 px-4 py-3 text-sm leading-6 text-destructive'
              >
                دریافت آمار واقعی ناموفق بود. کارت‌های بدون عدد در دسترس نیستند و بخش‌های دارای
                برچسب «نمونه» داده نمایشی هستند.
              </p>
            )}

            {!data ? (
              <OverviewSkeleton />
            ) : (
              <>
                <OverviewHeader
                  name={name}
                  pending={pending}
                  available={status === 'ready'}
                  health={data.health}
                  range={range}
                  onRangeChange={setRange}
                />

                <div className='grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-5'>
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

                <div className='grid items-start gap-6 lg:grid-cols-5'>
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

                <div className='grid items-start gap-6 lg:grid-cols-2'>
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
