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
    <div className='border-t border-border px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-muted-foreground'>
      <span>
        نمایش {shown} از {total} رکورد
      </span>
      <div className='flex items-center gap-4'>
        <button
          disabled={page <= 1}
          className='rounded-md border border-input bg-background px-3 py-1.5 text-sm hover:bg-accent disabled:opacity-50 disabled:pointer-events-none'
          onClick={() => onPageChange(Math.max(1, page - 1))}
        >
          قبلی
        </button>
        <b className='text-sm font-semibold'>{page}</b>
        <button
          disabled={page * limit >= total}
          className='rounded-md border border-input bg-background px-3 py-1.5 text-sm hover:bg-accent disabled:opacity-50 disabled:pointer-events-none'
          onClick={() => onPageChange(page + 1)}
        >
          بعدی
        </button>
      </div>
    </div>
  )
}
