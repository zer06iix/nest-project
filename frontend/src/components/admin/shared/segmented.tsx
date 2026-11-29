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
      <TabsList
        className={cn(
          'gap-0.5 rounded-[14px]! border-0! bg-[#f0e9e6]! p-[3px] group-data-horizontal/tabs:h-10',
          className
        )}
      >
        {options.map(option => (
          <TabsTrigger
            key={option.value}
            value={option.value}
            className={cn(
              'cursor-pointer rounded-[11px]! border border-transparent! bg-transparent! px-4 text-[13px] font-medium text-[#5f5559] shadow-none! transition-colors duration-150 outline-none',
              'hover:bg-[#e6dcd8]! hover:text-[#241d20]',
              'focus-visible:border-[#a52f47]! focus-visible:ring-[3px] focus-visible:ring-[#a52f47]/25 focus-visible:outline-none',
              'active:bg-[#dfd3ce]!',
              'data-active:border-[#e3d3cf]! data-active:bg-white! data-active:font-bold data-active:text-[#a52f47]',
              'data-active:hover:bg-white! data-active:hover:text-[#a52f47] data-active:active:bg-white!',
              'group-data-[variant=default]/tabs-list:data-active:shadow-none!'
            )}
          >
            {option.label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  )
}
