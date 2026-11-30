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

function Status({ ok, label, caption }: { ok: boolean; label: string; caption: string }) {
  return (
    <span className='flex items-center gap-2'>
      <span
        className={`size-2 rounded-full ring-4 ${
          ok ? 'bg-[#2f8f6b] ring-[#2f8f6b]/15' : 'bg-[#d9903d] ring-[#d9903d]/20'
        }`}
      />
      <span className='text-[#7a6f74]'>{caption}:</span>
      <span className='font-medium text-[#3a2f33]'>{label}</span>
    </span>
  )
}

export function OverviewHeader({
  name,
  pending,
  available,
  health,
  range,
  onRangeChange,
}: {
  name: string
  pending: number
  available: boolean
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
    <header className='flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between'>
      <div>
        <p className='min-h-5 text-sm text-[#6b6065]'>
          {date && `${date}؛ `}
          {hello}، {name}
        </p>
        <h2 className='mt-1 text-2xl font-bold leading-snug text-[#241d20] md:text-[30px]'>
          {!available ? (
            'نمای کلی پلتفرم'
          ) : pending > 0 ? (
            <>
              <span className='tabular-nums text-[#a52f47]'>{fmt(pending)}</span> مورد منتظر بررسی
              شماست
            </>
          ) : (
            'امروز صف بررسی خالی است'
          )}
        </h2>
        <p className='mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[13px]'>
          <Status
            ok={health.platform.ok}
            label={health.platform.label}
            caption='پلتفرم'
          />
          <Status
            ok={health.analytics.ok}
            label={health.analytics.label}
            caption='آمار'
          />
          {health.syncedAgo && <span className='text-[#7a6f74]'>{health.syncedAgo}</span>}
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
