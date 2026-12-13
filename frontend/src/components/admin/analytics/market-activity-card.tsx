'use client'

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CARD } from '@/components/admin/overview/theme'
import { cn } from '@/lib/utils'
import { chartData } from '@/lib/admin-data'

export function MarketActivityCard() {
  return (
    <Card className={cn(CARD, 'flex flex-col')}>
      <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
        <div>
          <CardTitle className='text-base font-bold text-[#241d20]'>فعالیت بازار</CardTitle>
          <CardDescription className='text-[13px] text-[#6b6065]'>
            کلیک خروجی و محصولات جدید
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className='pt-0 h-80 flex-1'>
        <ResponsiveContainer
          width='100%'
          height='100%'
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
      </CardContent>
    </Card>
  )
}
