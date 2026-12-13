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
      <div className='mx-auto flex min-h-[60vh] max-w-[1500px] items-center justify-center px-4 py-6 md:px-8 md:py-8'>
        <div className='text-sm text-[#7a6f74]'>{message}</div>
      </div>
    </AdminFrame>
  )
}
