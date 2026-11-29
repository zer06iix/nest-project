import { cn } from '@/lib/utils'

export function SimpleTabs({
  values,
  value,
  onValueChange,
}: {
  values: string[]
  value: string
  onValueChange: (value: string) => void
}) {
  return (
    <div className='flex gap-1 border-b border-border pb-3'>
      {values.map(val => (
        <button
          key={val}
          type='button'
          className={cn(
            'flex-1 rounded-t-lg border-b-2 px-4 py-2 text-sm font-medium hover:text-foreground hover:border-primary',
            val === value
              ? 'border-primary text-primary'
              : 'border-transparent text-muted-foreground'
          )}
          onClick={() => onValueChange(val)}
        >
          {val}
        </button>
      ))}
    </div>
  )
}
