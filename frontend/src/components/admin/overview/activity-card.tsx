'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Segmented } from '@/components/admin/shared/segmented'
import { ROUTES, type ActivityItem } from '@/lib/overview-data'
import { cn } from '@/lib/utils'
import { DemoBadge } from './demo-badge'
import { BODY_PAD, CARD, HEAD_PAD, SUBTITLE, TITLE, TONE } from './theme'

type Filter = 'all' | 'important' | 'shop' | 'product'

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'همه' },
  { value: 'important', label: 'مهم' },
  { value: 'shop', label: 'فروشگاه‌ها' },
  { value: 'product', label: 'محصولات' },
]

function matches(item: ActivityItem, filter: Filter) {
  if (filter === 'important') return item.important
  if (filter === 'shop') return item.kind === 'shop'
  if (filter === 'product') return item.kind === 'product' || item.kind === 'price'
  return true
}

export function ActivityCard({ items, className }: { items: ActivityItem[]; className?: string }) {
  const [filter, setFilter] = useState<Filter>('all')
  const shown = items.filter(item => matches(item, filter))

  return (
    <Card className={cn(CARD, className)}>
      <CardHeader className={cn('flex flex-row items-start justify-between gap-3', HEAD_PAD)}>
        <div>
          <div className='flex items-center gap-2'>
            <CardTitle className={TITLE}>فعالیت‌های اخیر</CardTitle>
            <DemoBadge />
          </div>
          <CardDescription className={SUBTITLE}>رویدادهای مهم پلتفرم</CardDescription>
        </div>
        <Link
          href={ROUTES.auditLogs}
          className='text-[13px] font-bold text-[#a52f47] hover:underline'
        >
          مشاهده همه
        </Link>
      </CardHeader>

      <CardContent className={BODY_PAD}>
        <Segmented
          value={filter}
          onChange={setFilter}
          options={FILTERS}
        />

        {shown.length === 0 ? (
          <p className='py-8 text-center text-sm text-[#6b6065]'>
            فعالیتی با این فیلتر وجود ندارد.
          </p>
        ) : (
          <ul className='mt-3'>
            {shown.map(item => (
              <li
                key={item.id}
                className='border-b border-[#f1e9e6] last:border-0'
              >
                <Link
                  href={item.href}
                  className='flex items-center gap-3 rounded-lg px-1 py-3 outline-none transition-colors hover:bg-[#faf6f4] focus-visible:ring-3 focus-visible:ring-[#a52f47]/30'
                >
                  <span
                    className='size-2.5 shrink-0 rounded-full'
                    style={{ background: TONE[item.tone] }}
                  />
                  <span className='min-w-0 flex-1'>
                    <b className='block text-sm font-bold text-[#241d20]'>{item.title}</b>
                    <span className='block text-[13px] leading-5 text-[#6b6065]'>{item.desc}</span>
                  </span>
                  <time className='shrink-0 text-xs text-[#7a6f74]'>{item.time}</time>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
