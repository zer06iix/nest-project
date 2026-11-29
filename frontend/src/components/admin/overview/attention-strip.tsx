import Link from 'next/link'
import { CircleCheck, ChevronLeft } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { fmt, type AttentionItem } from '@/lib/overview-data'
import { cn } from '@/lib/utils'
import { DemoBadge } from './demo-badge'
import { CARD } from './theme'

export function AttentionStrip({ items }: { items: AttentionItem[] }) {
  const open = items.filter(item => item.count > 0)
  const total = open.reduce((sum, item) => sum + item.count, 0)

  return (
    <Card className={cn(CARD, 'flex flex-col gap-4 p-5 md:p-6')}>
      <div className='flex items-baseline justify-between gap-3'>
        <h3 className='text-base font-bold text-[#241d20]'>نیاز به توجه</h3>
        {total > 0 && <span className='text-[13px] text-[#6b6065]'>{fmt(total)} مورد در صف</span>}
      </div>

      {open.length === 0 ? (
        <p className='flex items-center gap-2 rounded-xl bg-[#eef7f2] px-4 py-3 text-sm text-[#1f6e4e]'>
          <CircleCheck className='size-4' />
          همه موارد بررسی شده‌اند.
        </p>
      ) : (
        <ul
          className='grid gap-3'
          style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}
        >
          {open.map(item => (
            <li key={item.key}>
              <Link
                href={item.href}
                className='group flex h-full min-h-[64px] items-center gap-3 rounded-xl bg-[#faf1ef] px-4 py-3 outline-none transition-colors hover:bg-[#f5e3df] focus-visible:ring-3 focus-visible:ring-[#a52f47]/30'
              >
                <span className='min-w-8 text-2xl font-extrabold leading-none tabular-nums text-[#a52f47]'>
                  {fmt(item.count)}
                </span>
                <span className='flex-1 text-sm leading-6 text-[#3a2f33]'>{item.label}</span>
                {item.demo && <DemoBadge />}
                <ChevronLeft
                  aria-hidden
                  className='size-4 shrink-0 text-[#b9a29c] transition-transform group-hover:-translate-x-0.5'
                />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}
