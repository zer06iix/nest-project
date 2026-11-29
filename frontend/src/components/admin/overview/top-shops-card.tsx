'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Segmented } from '@/components/admin/shared/segmented'
import { ROUTES, faDigits, fmt, fmtCompact, fmtPct, type ShopRow } from '@/lib/overview-data'
import { cn } from '@/lib/utils'
import { CARD } from './theme'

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
    <Card className={cn(CARD, 'gap-0 p-0', className)}>
      <CardHeader className='flex flex-row items-start justify-between gap-3 p-4 pb-0 md:p-5 md:pb-0'>
        <div>
          <CardTitle className='text-[15px] font-extrabold text-[#241d20]'>
            برترین فروشگاه‌ها
          </CardTitle>
          <CardDescription className='mt-1 text-xs text-[#8a7e82]'>{hint}</CardDescription>
        </div>
        <Link
          href={ROUTES.shops}
          className='text-xs font-bold text-[#a52f47] hover:underline'
        >
          مشاهده همه
        </Link>
      </CardHeader>

      <CardContent className='p-4 pt-4 md:p-5 md:pt-4'>
        <Segmented
          value={sort}
          onChange={setSort}
          options={SORTS}
        />

        <ol className='mt-2'>
          {ranked.map((shop, i) => (
            <li
              key={shop.name}
              className='border-b border-[#f1e9e6] last:border-0'
            >
              <Link
                href={ROUTES.shops}
                className='flex items-center gap-3 rounded-lg px-1 py-3 outline-none transition-colors hover:bg-[#faf6f4] focus-visible:ring-3 focus-visible:ring-[#a52f47]/30'
              >
                <span className='w-4 text-center text-sm font-bold tabular-nums text-[#b3a8ac]'>
                  {faDigits(i + 1)}
                </span>
                <span className='flex size-8 items-center justify-center rounded-xl bg-[#fbeef0] text-sm font-extrabold text-[#a52f47]'>
                  {shop.name[0]}
                </span>
                <span className='min-w-0 flex-1'>
                  <b className='block text-sm font-bold text-[#241d20]'>{shop.name}</b>
                  <span className='flex gap-3 text-xs text-[#8a7e82]'>
                    <span>{fmtCompact(shop.clicks)} کلیک</span>
                    <span>{fmt(shop.products)} محصول</span>
                  </span>
                </span>
                <bdi
                  dir='ltr'
                  className='rounded-full bg-[#e8f4ee] px-2 py-0.5 text-xs font-bold tabular-nums text-[#237a58]'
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
