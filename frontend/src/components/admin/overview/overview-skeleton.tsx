import { Skeleton } from '@/components/ui/skeleton'

export function OverviewSkeleton() {
  return (
    <>
      <div className='space-y-3'>
        <Skeleton className='h-4 w-40 rounded-md bg-[#f0e9e6]' />
        <Skeleton className='h-9 w-80 max-w-full rounded-md bg-[#f0e9e6]' />
      </div>
      <div className='grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5'>
        {Array.from({ length: 5 }, (_, i) => (
          <Skeleton
            key={i}
            className='h-[118px] rounded-2xl bg-[#f0e9e6] last:col-span-2 sm:last:col-span-1'
          />
        ))}
      </div>
      <Skeleton className='h-24 rounded-2xl bg-[#f0e9e6]' />
      <Skeleton className='h-[420px] rounded-2xl bg-[#f0e9e6]' />
    </>
  )
}
