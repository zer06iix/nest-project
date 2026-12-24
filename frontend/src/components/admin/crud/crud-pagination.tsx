import { ActionButton } from '@/components/ui/action-button'
export function CrudPagination({
  shown,
  total,
  page,
  limit,
  onPageChange,
}: {
  shown: number
  total: number
  page: number
  limit: number
  onPageChange: (page: number) => void
}) {
  return (
    <div className='flex flex-col gap-3 border-t border-line px-5 py-3.5 text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between'>
      <span>
        نمایش {shown.toLocaleString('fa-IR')} از {total.toLocaleString('fa-IR')} رکورد
      </span>
      <div className='flex items-center gap-3'>
        <ActionButton
          type='button'
          disabled={page <= 1}
          variant='surface'
          size='sm'
          className='rounded-lg transition-colors disabled:pointer-events-none disabled:opacity-45'
          onClick={() => onPageChange(Math.max(1, page - 1))}
        >
          قبلی
        </ActionButton>
        <b className='text-sm font-semibold tabular-nums text-ink'>
          {page.toLocaleString('fa-IR')}
        </b>
        <ActionButton
          type='button'
          disabled={page * limit >= total}
          variant='surface'
          size='sm'
          className='rounded-lg transition-colors disabled:pointer-events-none disabled:opacity-45'
          onClick={() => onPageChange(page + 1)}
        >
          بعدی
        </ActionButton>
      </div>
    </div>
  )
}
