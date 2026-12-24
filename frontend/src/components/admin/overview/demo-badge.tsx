import { cn } from '@/lib/utils'

export function DemoBadge({ className }: { className?: string }) {
  return (
    <span
      title='داده نمایشی؛ هنوز به سرور متصل نیست'
      className={cn(
        'inline-flex shrink-0 items-center rounded-md border border-[#e6d9c8] bg-warning-wash px-1.5 py-0.5 text-[11px] font-bold leading-none text-warning-ink',
        className
      )}
    >
      نمونه
    </span>
  )
}
