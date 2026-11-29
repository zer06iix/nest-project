import { AdminFrame } from '@/components/admin/layout'

export function PageLoading({
  title,
  message = 'در حال بارگذاری...',
}: {
  title: string
  message?: string
}) {
  return (
    <AdminFrame title={title}>
      <div className='flex h-full items-center justify-center'>
        <div className='text-muted-foreground text-sm'>{message}</div>
      </div>
    </AdminFrame>
  )
}
