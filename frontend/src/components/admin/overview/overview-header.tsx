'use client'

import { useEffect, useState } from 'react'
import { Segmented } from '@/components/admin/shared/segmented'
import { RANGES, fmt, type Health, type RangeKey } from '@/lib/overview-data'

function greeting(hour: number) {
  if (hour < 5) return 'شب بخیر'
  if (hour < 12) return 'صبح بخیر'
  if (hour < 17) return 'روز بخیر'
  if (hour < 20) return 'عصر بخیر'
  return 'شب بخیر'
}

export function OverviewHeader({
  name,
  pending,
  health,
  range,
  onRangeChange,
}: {
  name: string
  pending: number
  health: Health
  range: RangeKey
  onRangeChange: (range: RangeKey) => void
}) {
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    setNow(new Date())
  }, [])

  const date = now
    ? new Intl.DateTimeFormat('fa-IR', { weekday: 'long', day: 'numeric', month: 'long' }).format(
        now
      )
    : ''
  const hello = now ? greeting(now.getHours()) : 'سلام'

  return (
    <header className='flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between'>
      <div>
        <p className='min-h-5 text-[13px] text-[#8a7e82]'>
          {date && `${date}؛ `}
          {hello}، {name}
        </p>
        <h2 className='mt-1 text-2xl font-extrabold leading-snug text-[#241d20] md:text-[28px]'>
          {pending > 0 ? (
            <>
              <span className='text-[#a52f47] tabular-nums'>{fmt(pending)}</span> مورد منتظر بررسی
              شماست
            </>
          ) : (
            'امروز صف بررسی خالی است'
          )}
        </h2>
        <p className='mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#5b5054]'>
          <span className='flex items-center gap-2'>
            <span
              className={`size-2 rounded-full ring-4 ${
                health.ok ? 'bg-[#2f8f6b] ring-[#2f8f6b]/15' : 'bg-[#d9903d] ring-[#d9903d]/20'
              }`}
            />
            {health.label}
          </span>
          <span className='text-[#8a7e82]'>{health.syncedAgo}</span>
        </p>
      </div>

      <Segmented
        value={range}
        onChange={onRangeChange}
        options={RANGES}
      />
    </header>
  )
}
