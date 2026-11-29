'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Segmented } from '@/components/admin/shared/segmented'
import { ROUTES, type ActivityItem } from '@/lib/overview-data'
import { cn } from '@/lib/utils'
import { CARD, TONE } from './theme'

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
    <Card className={cn(CARD, 'gap-0 p-0', className)}>
      <CardHeader className='flex flex-row items-start justify-between gap-3 p-4 pb-0 md:p-5 md:pb-0'>
        <div>
          <CardTitle className='text-[15px] font-extrabold text-[#241d20]'>
            فعالیت‌های اخیر
          </CardTitle>
          <CardDescription className='mt-1 text-xs text-[#8a7e82]'>
            رویدادهای مهم پلتفرم
          </CardDescription>
        </div>
        <Link
          href={ROUTES.auditLogs}
          className='text-xs font-bold text-[#a52f47] hover:underline'
        >
          مشاهده همه
        </Link>
      </CardHeader>

      <CardContent className='p-4 pt-4 md:p-5 md:pt-4'>
        <Segmented
          value={filter}
          onChange={setFilter}
          options={FILTERS}
        />

        {shown.length === 0 ? (
          <p className='py-8 text-center text-sm text-[#8a7e82]'>
            فعالیتی با این فیلتر وجود ندارد.
          </p>
        ) : (
          <ul className='mt-2'>
            {shown.map(item => (
              <li
                key={item.id}
                className='border-b border-[#f1e9e6] last:border-0'
              >
                <Link
                  href={item.href}
                  className='flex items-start gap-3 rounded-lg px-1 py-3 outline-none transition-colors hover:bg-[#faf6f4] focus-visible:ring-3 focus-visible:ring-[#a52f47]/30'
                >
                  <span
                    className='mt-2 size-2 shrink-0 rounded-full'
                    style={{ background: TONE[item.tone] }}
                  />
                  <span className='min-w-0 flex-1'>
                    <b className='block text-sm font-bold text-[#241d20]'>{item.title}</b>
                    <span className='text-xs leading-5 text-[#8a7e82]'>{item.desc}</span>
                  </span>
                  <time className='shrink-0 pt-0.5 text-xs text-[#a89da1]'>{item.time}</time>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
