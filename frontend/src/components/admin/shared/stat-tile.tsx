import { cn } from '@/lib/utils'
import { CARD } from '@/components/admin/overview/theme'

export function StatTile({
  label,
  value,
  hint,
  hintClassName = 'text-success',
}: {
  label: string
  value: string | number
  hint: string
  hintClassName?: string
}) {
  return (
    <div className={cn(CARD, 'flex flex-col p-5')}>
      <span className='text-xs font-medium text-ink-sub'>{label}</span>
      <b className='mt-2 text-2xl font-extrabold tabular-nums text-ink'>
        {typeof value === 'number' ? value.toLocaleString('fa-IR') : value}
      </b>
      <em className={cn('mt-1.5 text-xs not-italic font-medium', hintClassName)}>{hint}</em>
    </div>
  )
}
