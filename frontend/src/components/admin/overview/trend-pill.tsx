import { TrendingDown, TrendingUp } from 'lucide-react'
import { TREND_SUFFIX, fmtPct } from '@/lib/overview-data'
import { cn } from '@/lib/utils'

export function TrendPill({
  delta,
  good = 'up',
  muted = false,
  showSuffix = true,
}: {
  delta: number | null
  good?: 'up' | 'down'
  muted?: boolean
  showSuffix?: boolean
}) {
  if (delta === null) return <span className='text-xs text-[#7a6f74]'>— روند نامشخص</span>

  const flat = muted || delta === 0
  const positive = delta > 0 === (good === 'up')
  const tone = flat
    ? 'bg-[#f3eeec] text-[#6b6065]'
    : positive
      ? 'bg-[#e8f4ee] text-[#1f6e4e]'
      : 'bg-[#fbf0dd] text-[#8a560e]'
  const Icon = delta >= 0 ? TrendingUp : TrendingDown

  return (
    <p className='flex flex-wrap items-center gap-x-2 gap-y-1 text-xs'>
      <span
        className={cn(
          'inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-bold tabular-nums',
          tone
        )}
      >
        <Icon className='size-3.5' />
        <bdi dir='ltr'>{fmtPct(delta)}</bdi>
      </span>
      {showSuffix && <span className='text-[#6b6065]'>{TREND_SUFFIX}</span>}
    </p>
  )
}
