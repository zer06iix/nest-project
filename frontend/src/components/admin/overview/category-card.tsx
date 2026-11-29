'use client'

import { useMemo, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Segmented } from '@/components/admin/shared/segmented'
import { faDigits, fmt, fmtCompact, percentsSumTo100, type CategoryRow } from '@/lib/overview-data'
import { cn } from '@/lib/utils'
import { CARD, CATEGORY_COLORS } from './theme'

type By = 'products' | 'clicks'

export function CategoryCard({ rows, className }: { rows: CategoryRow[]; className?: string }) {
  const [by, setBy] = useState<By>('products')

  const slices = useMemo(() => {
    const sorted = [...rows].sort((a, b) => b[by] - a[by])
    const top = sorted.slice(0, 5).map(r => ({ name: r.name, value: r[by] }))
    const rest = sorted.slice(5).reduce((sum, r) => sum + r[by], 0)
    const all = rest > 0 ? [...top, { name: 'سایر', value: rest }] : top
    const pct = percentsSumTo100(all.map(s => s.value))
    return all.map((s, i) => ({ ...s, pct: pct[i] }))
  }, [rows, by])

  return (
    <Card className={cn(CARD, 'gap-0 p-0', className)}>
      <CardHeader className='flex flex-row items-start justify-between gap-3 p-4 pb-0 md:p-5 md:pb-0'>
        <div>
          <CardTitle className='text-[15px] font-extrabold text-[#241d20]'>دسته‌بندی‌ها</CardTitle>
          <CardDescription className='mt-1 text-xs text-[#8a7e82]'>
            {by === 'products' ? 'سهم از تعداد محصولات' : 'سهم از کلیک خروجی'}
          </CardDescription>
        </div>
        <Segmented
          value={by}
          onChange={setBy}
          options={[
            { value: 'products', label: 'محصول' },
            { value: 'clicks', label: 'کلیک' },
          ]}
        />
      </CardHeader>

      <CardContent className='p-4 pt-5 md:p-5 md:pt-5'>
        <div className='flex h-3 w-full gap-0.5 overflow-hidden rounded-full'>
          {slices.map((s, i) => (
            <span
              key={s.name}
              className='h-full first:rounded-s-full last:rounded-e-full'
              style={{ width: `${s.pct}%`, background: CATEGORY_COLORS[i] }}
            />
          ))}
        </div>

        <ul className='mt-5 space-y-3'>
          {slices.map((s, i) => (
            <li
              key={s.name}
              className='flex items-center gap-3 text-sm'
            >
              <span
                className='size-2.5 shrink-0 rounded-full'
                style={{ background: CATEGORY_COLORS[i] }}
              />
              <span className='flex-1 text-[#3a2f33]'>{s.name}</span>
              <span className='text-xs text-[#8a7e82]'>
                {by === 'products' ? `${fmt(s.value)} محصول` : `${fmtCompact(s.value)} کلیک`}
              </span>
              <b className='w-10 text-end font-extrabold tabular-nums text-[#241d20]'>
                {faDigits(s.pct)}٪
              </b>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
