import Link from 'next/link'
import { CircleCheck, ChevronLeft } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { fmt, type AttentionItem } from '@/lib/overview-data'
import { cn } from '@/lib/utils'
import { CARD } from './theme'

export function AttentionStrip({ items }: { items: AttentionItem[] }) {
  const open = items.filter(item => item.count > 0)
  const total = open.reduce((sum, item) => sum + item.count, 0)

  return (
    <Card className={cn(CARD, 'gap-3 p-4 md:p-5')}>
      <div className='flex items-baseline justify-between gap-3'>
        <h3 className='text-[15px] font-extrabold text-[#241d20]'>نیاز به توجه</h3>
        {total > 0 && <span className='text-xs text-[#8a7e82]'>{fmt(total)} مورد در صف</span>}
      </div>

      {open.length === 0 ? (
        <p className='flex items-center gap-2 rounded-xl bg-[#eef7f2] px-4 py-3 text-sm text-[#237a58]'>
          <CircleCheck className='size-4' />
          همه موارد بررسی شده‌اند.
        </p>
      ) : (
        <ul className='grid gap-2 sm:grid-cols-2 xl:grid-cols-4'>
          {open.map(item => (
            <li key={item.key}>
              <Link
                href={item.href}
                className='group flex h-full items-center gap-3 rounded-xl bg-[#faf1ef] px-4 py-3 outline-none transition-colors hover:bg-[#f5e3df] focus-visible:ring-3 focus-visible:ring-[#a52f47]/30'
              >
                <span className='min-w-8 text-2xl font-extrabold leading-none tabular-nums text-[#a52f47]'>
                  {fmt(item.count)}
                </span>
                <span className='flex-1 text-[13px] leading-5 text-[#3a2f33]'>{item.label}</span>
                <ChevronLeft className='size-4 shrink-0 text-[#c9a9a2] transition-transform group-hover:-translate-x-0.5' />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}
