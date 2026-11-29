import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { fmt, type Kpi } from '@/lib/overview-data'
import { cn } from '@/lib/utils'
import { CARD } from './theme'
import { TrendPill } from './trend-pill'

export function KpiCard({ kpi }: { kpi: Kpi }) {
  const zero = kpi.value === 0

  return (
    <Link
      href={kpi.href}
      className='group block rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-[#a52f47]/30'
    >
      <Card className={cn(CARD, 'h-full gap-0 p-4 transition-colors group-hover:border-[#d9b9b3]')}>
        <div className='flex items-start justify-between gap-2'>
          <p className='text-[13px] font-medium leading-5 text-[#6f6468]'>{kpi.label}</p>
          <ChevronLeft className='mt-0.5 size-4 shrink-0 text-[#cdbdb8] transition-transform group-hover:-translate-x-0.5 group-hover:text-[#a52f47]' />
        </div>

        <div className='mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1'>
          <span
            className={cn(
              'text-[28px] font-extrabold leading-none tabular-nums',
              zero ? 'text-[#b3a8ac]' : 'text-[#241d20]'
            )}
          >
            {fmt(kpi.value)}
          </span>
          {kpi.secondary && <span className='text-xs text-[#8a7e82]'>{kpi.secondary}</span>}
        </div>

        <div className='mt-3'>
          <TrendPill
            delta={kpi.delta}
            good={kpi.good}
            muted={zero}
          />
        </div>
      </Card>
    </Link>
  )
}
