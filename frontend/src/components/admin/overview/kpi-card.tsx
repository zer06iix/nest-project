import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { fmt, type Kpi } from '@/lib/overview-data'
import { cn } from '@/lib/utils'
import { DemoBadge } from './demo-badge'
import { CARD } from './theme'
import { TrendPill } from './trend-pill'

export function KpiCard({ kpi }: { kpi: Kpi }) {
  const unavailable = kpi.value === null
  const zero = kpi.value === 0

  return (
    <Link
      href={kpi.href}
      className='group block h-full rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-[#a52f47]/30'
    >
      <Card
        className={cn(
          CARD,
          'flex h-full min-h-[156px] flex-col p-5 transition-colors group-hover:border-[#c99a92] group-hover:bg-[#fffaf9]'
        )}
      >
        <div className='flex min-h-10 items-start justify-between gap-2'>
          <p className='text-sm font-medium leading-5 text-[#5f5559]'>{kpi.label}</p>
          <ChevronLeft
            aria-hidden
            className='mt-0.5 size-4 shrink-0 text-[#b9a29c] transition-transform group-hover:-translate-x-0.5 group-hover:text-[#a52f47]'
          />
        </div>

        <div className='mt-2 flex min-h-9 items-center gap-2'>
          <span
            className={cn(
              'text-[30px] font-extrabold leading-none tabular-nums',
              unavailable || zero ? 'text-[#a89da1]' : 'text-[#241d20]'
            )}
          >
            {unavailable ? '—' : fmt(kpi.value as number)}
          </span>
          {kpi.demo && <DemoBadge />}
        </div>

        <p className='mt-1 min-h-5 text-xs text-[#6b6065]'>
          {unavailable ? 'داده در دسترس نیست' : (kpi.secondary ?? '')}
        </p>

        <div className='mt-auto pt-3'>
          <TrendPill
            delta={unavailable ? null : kpi.delta}
            good={kpi.good}
            muted={zero}
          />
        </div>
      </Card>
    </Link>
  )
}
