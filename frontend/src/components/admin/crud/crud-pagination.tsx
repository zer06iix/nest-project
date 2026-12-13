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
    <div className='flex flex-col gap-3 border-t border-[#eadfdb] px-5 py-3.5 text-xs text-[#6b6065] sm:flex-row sm:items-center sm:justify-between'>
      <span>
        نمایش {shown.toLocaleString('fa-IR')} از {total.toLocaleString('fa-IR')} رکورد
      </span>
      <div className='flex items-center gap-3'>
        <button
          type='button'
          disabled={page <= 1}
          className='rounded-lg border border-[#eadfdb] bg-white px-3 py-1.5 text-xs font-medium text-[#241d20] transition-colors hover:bg-[#faf6f4] disabled:pointer-events-none disabled:opacity-45'
          onClick={() => onPageChange(Math.max(1, page - 1))}
        >
          قبلی
        </button>
        <b className='text-sm font-semibold tabular-nums text-[#241d20]'>
          {page.toLocaleString('fa-IR')}
        </b>
        <button
          type='button'
          disabled={page * limit >= total}
          className='rounded-lg border border-[#eadfdb] bg-white px-3 py-1.5 text-xs font-medium text-[#241d20] transition-colors hover:bg-[#faf6f4] disabled:pointer-events-none disabled:opacity-45'
          onClick={() => onPageChange(page + 1)}
        >
          بعدی
        </button>
      </div>
    </div>
  )
}
