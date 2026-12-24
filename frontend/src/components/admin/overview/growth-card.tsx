'use client'

import { useState } from 'react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Segmented } from '@/components/admin/shared/segmented'
import {
  RANGES,
  fmt,
  fmtPct,
  type GrowthMetric,
  type OverviewData,
  type RangeKey,
} from '@/lib/overview-data'
import { cn } from '@/lib/utils'
import { DemoBadge } from './demo-badge'
import { BODY_PAD, CARD, HEAD_PAD, SUBTITLE, TITLE } from './theme'
import { TrendPill } from './trend-pill'

const METRICS: { value: GrowthMetric; label: string; unit: string }[] = [
  { value: 'users', label: 'کاربران', unit: 'کاربر جدید' },
  { value: 'shops', label: 'فروشگاه‌ها', unit: 'فروشگاه جدید' },
  { value: 'clicks', label: 'کلیک خروجی', unit: 'کلیک خروجی' },
]

const TICK = { fontSize: 12, fill: '#5f5559' }

export function GrowthCard({
  range,
  growth,
  className,
}: {
  range: RangeKey
  growth: NonNullable<OverviewData['sample']>['growth']
  className?: string
}) {
  const [metric, setMetric] = useState<GrowthMetric>('clicks')
  const phrase = RANGES.find(r => r.value === range)?.phrase ?? ''
  const active = METRICS.find(m => m.value === metric)!
  const series = growth[metric]
  const summary = METRICS.map(m => `${m.label} ${fmtPct(growth[m.value].delta)}`).join('، ')

  return (
    <Card className={cn(CARD, className)}>
      <CardHeader
        className={cn('flex flex-col gap-3 md:flex-row md:items-start md:justify-between', HEAD_PAD)}
      >
        <div>
          <div className='flex items-center gap-2'>
            <CardTitle className={TITLE}>رشد بازار</CardTitle>
            <DemoBadge />
          </div>
          <CardDescription className={SUBTITLE}>
            {phrase}: {summary}
          </CardDescription>
        </div>
        <Segmented
          value={metric}
          onChange={setMetric}
          options={METRICS}
        />
      </CardHeader>

      <CardContent className={BODY_PAD}>
        <div className='flex flex-wrap items-center gap-x-3 gap-y-1'>
          <span className='text-3xl font-extrabold leading-none tabular-nums text-ink'>
            {fmt(series.total)}
          </span>
          <span className='text-sm text-ink-sub'>{active.unit}</span>
          <TrendPill delta={series.delta} />
        </div>

        <div className='mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs text-ink-sub'>
          <div className='flex items-center gap-4'>
            <span className='flex items-center gap-1.5'>
              <i className='block h-0.5 w-5 rounded bg-brand' />
              دوره جاری
            </span>
            <span className='flex items-center gap-1.5'>
              <i className='block w-5 border-t-2 border-dashed border-[#b9a9a4]' />
              دوره قبل
            </span>
          </div>
          <span>محور عمودی: تعداد {active.unit}</span>
        </div>

        <div className='mt-3 h-64'>
          <ResponsiveContainer
            width='100%'
            height='100%'
          >
            <AreaChart
              data={series.points}
              margin={{ top: 6, right: 0, bottom: 0, left: 0 }}
            >
              <defs>
                <linearGradient
                  id='growthFill'
                  x1='0'
                  y1='0'
                  x2='0'
                  y2='1'
                >
                  <stop
                    offset='5%'
                    stopColor='#a52f47'
                    stopOpacity={0.2}
                  />
                  <stop
                    offset='95%'
                    stopColor='#a52f47'
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid
                vertical={false}
                strokeDasharray='3 4'
                stroke='#efe6e3'
              />
              <XAxis
                dataKey='label'
                reversed
                axisLine={false}
                tickLine={false}
                interval='preserveStartEnd'
                minTickGap={28}
                tick={TICK}
              />
              <YAxis
                orientation='right'
                axisLine={false}
                tickLine={false}
                width={52}
                tick={TICK}
                tickFormatter={v => fmt(Number(v))}
              />
              <Tooltip
                formatter={v => fmt(Number(v))}
                contentStyle={{
                  direction: 'rtl',
                  borderRadius: 12,
                  border: '1px solid #eadfdb',
                  boxShadow: 'none',
                  fontSize: 13,
                }}
              />
              <Area
                name='دوره قبل'
                type='monotone'
                dataKey='previous'
                stroke='#b9a9a4'
                strokeWidth={1.5}
                strokeDasharray='4 4'
                fill='transparent'
                dot={false}
                isAnimationActive={false}
              />
              <Area
                name='دوره جاری'
                type='monotone'
                dataKey='current'
                stroke='#a52f47'
                strokeWidth={2.5}
                fill='url(#growthFill)'
                dot={false}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
