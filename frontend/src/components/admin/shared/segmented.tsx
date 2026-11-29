'use client'

import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'

export function Segmented<T extends string>({
  value,
  onChange,
  options,
  className,
}: {
  value: T
  onChange: (value: T) => void
  options: { value: T; label: string }[]
  className?: string
}) {
  return (
    <Tabs
      value={value}
      onValueChange={v => onChange(v as T)}
    >
      <TabsList className={cn('bg-[#f0e9e6] group-data-horizontal/tabs:h-8', className)}>
        {options.map(option => (
          <TabsTrigger
            key={option.value}
            value={option.value}
            className='px-3 text-[13px] data-active:font-bold data-active:text-[#a52f47]'
          >
            {option.label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  )
}
