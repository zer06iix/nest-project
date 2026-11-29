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
import { CARD } from './theme'
import { TrendPill } from './trend-pill'

const METRICS: { value: GrowthMetric; label: string; unit: string }[] = [
  { value: 'users', label: 'کاربران', unit: 'کاربر جدید' },
  { value: 'shops', label: 'فروشگاه‌ها', unit: 'فروشگاه جدید' },
  { value: 'clicks', label: 'کلیک خروجی', unit: 'کلیک خروجی' },
]

export function GrowthCard({
  range,
  growth,
  className,
}: {
  range: RangeKey
  growth: OverviewData['growth']
  className?: string
}) {
  const [metric, setMetric] = useState<GrowthMetric>('clicks')
  const phrase = RANGES.find(r => r.value === range)?.phrase ?? ''
  const active = METRICS.find(m => m.value === metric)!
  const series = growth[metric]
  const summary = METRICS.map(m => `${m.label} ${fmtPct(growth[m.value].delta)}`).join('، ')

  return (
    <Card className={cn(CARD, 'gap-0 p-0', className)}>
      <CardHeader className='flex flex-col gap-3 p-4 pb-0 md:flex-row md:items-start md:justify-between md:p-5 md:pb-0'>
        <div>
          <CardTitle className='text-[15px] font-extrabold text-[#241d20]'>رشد بازار</CardTitle>
          <CardDescription className='mt-1 text-xs leading-5 text-[#8a7e82]'>
            {phrase}: {summary}
          </CardDescription>
        </div>
        <Segmented
          value={metric}
          onChange={setMetric}
          options={METRICS}
        />
      </CardHeader>

      <CardContent className='p-4 pt-4 md:p-5 md:pt-4'>
        <div className='flex flex-wrap items-center gap-x-3 gap-y-1'>
          <span className='text-3xl font-extrabold leading-none tabular-nums text-[#241d20]'>
            {fmt(series.total)}
          </span>
          <span className='text-[13px] text-[#6f6468]'>{active.unit}</span>
          <TrendPill delta={series.delta} />
        </div>

        <div className='mt-4 h-64'>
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
                tick={{ fontSize: 11, fill: '#8a7e82' }}
              />
              <YAxis
                orientation='right'
                axisLine={false}
                tickLine={false}
                width={48}
                tick={{ fontSize: 11, fill: '#8a7e82' }}
                tickFormatter={v => fmt(Number(v))}
              />
              <Tooltip
                formatter={v => fmt(Number(v))}
                contentStyle={{
                  direction: 'rtl',
                  borderRadius: 12,
                  border: '1px solid #eadfdb',
                  boxShadow: 'none',
                  fontSize: 12,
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
