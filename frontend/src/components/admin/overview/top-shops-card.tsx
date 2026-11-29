'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Segmented } from '@/components/admin/shared/segmented'
import { ROUTES, faDigits, fmt, fmtCompact, fmtPct, type ShopRow } from '@/lib/overview-data'
import { cn } from '@/lib/utils'
import { DemoBadge } from './demo-badge'
import { BODY_PAD, CARD, HEAD_PAD, SUBTITLE, TITLE } from './theme'

type Sort = 'clicks' | 'products' | 'growth'

const SORTS: { value: Sort; label: string; hint: string }[] = [
  { value: 'clicks', label: 'کلیک', hint: 'بر اساس کلیک خروجی' },
  { value: 'products', label: 'محصول', hint: 'بر اساس تعداد محصول' },
  { value: 'growth', label: 'رشد', hint: 'بر اساس رشد' },
]

export function TopShopsCard({ shops, className }: { shops: ShopRow[]; className?: string }) {
  const [sort, setSort] = useState<Sort>('clicks')
  const ranked = useMemo(
    () => [...shops].sort((a, b) => b[sort] - a[sort]).slice(0, 5),
    [shops, sort]
  )
  const hint = SORTS.find(s => s.value === sort)?.hint

  return (
    <Card className={cn(CARD, className)}>
      <CardHeader className={cn('flex flex-row items-start justify-between gap-3', HEAD_PAD)}>
        <div>
          <div className='flex items-center gap-2'>
            <CardTitle className={TITLE}>برترین فروشگاه‌ها</CardTitle>
            <DemoBadge />
          </div>
          <CardDescription className={SUBTITLE}>{hint}</CardDescription>
        </div>
        <Link
          href={ROUTES.shops}
          className='text-[13px] font-bold text-[#a52f47] hover:underline'
        >
          مشاهده همه
        </Link>
      </CardHeader>

      <CardContent className={BODY_PAD}>
        <Segmented
          value={sort}
          onChange={setSort}
          options={SORTS}
        />

        <ol className='mt-3'>
          {ranked.map((shop, i) => (
            <li
              key={shop.name}
              className='border-b border-[#f1e9e6] last:border-0'
            >
              <Link
                href={ROUTES.shops}
                className='grid grid-cols-[1.25rem_2.25rem_minmax(0,1fr)_4.5rem] items-center gap-3 rounded-lg px-1 py-3 outline-none transition-colors hover:bg-[#faf6f4] focus-visible:ring-3 focus-visible:ring-[#a52f47]/30'
              >
                <span className='text-center text-sm font-bold tabular-nums text-[#7a6f74]'>
                  {faDigits(i + 1)}
                </span>
                <span className='flex size-9 items-center justify-center rounded-xl bg-[#fbeef0] text-sm font-extrabold text-[#a52f47]'>
                  {shop.name[0]}
                </span>
                <span className='min-w-0'>
                  <b className='block truncate text-sm font-bold text-[#241d20]'>
                    <bdi>{shop.name}</bdi>
                  </b>
                  <span className='mt-0.5 flex gap-3 text-xs text-[#6b6065]'>
                    <span>{fmtCompact(shop.clicks)} کلیک</span>
                    <span>{fmt(shop.products)} محصول</span>
                  </span>
                </span>
                <bdi
                  dir='ltr'
                  className='justify-self-end rounded-full bg-[#e8f4ee] px-2 py-0.5 text-xs font-bold tabular-nums text-[#1f6e4e]'
                >
                  {fmtPct(shop.growth)}
                </bdi>
              </Link>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  )
}
