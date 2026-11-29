import { cn } from '@/lib/utils'

export function StatTile({
  label,
  value,
  hint,
  hintClassName = 'text-green-600',
}: {
  label: string
  value: string | number
  hint: string
  hintClassName?: string
}) {
  return (
    <div className='flex flex-col rounded-lg border border-input bg-background p-4'>
      <span className='text-xs text-muted-foreground'>{label}</span>
      <b className='mt-1 text-lg font-bold'>{value}</b>
      <em className={cn('mt-[2px] text-xs', hintClassName)}>{hint}</em>
    </div>
  )
}
