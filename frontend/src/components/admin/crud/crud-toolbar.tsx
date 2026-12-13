import { Search, Trash2 } from 'lucide-react'

export function CrudToolbar({
  query,
  onQueryChange,
  statusOptions,
  filterStatus,
  onStatusChange,
  selectedCount,
  onRemoveSelected,
}: {
  query: string
  onQueryChange: (value: string) => void
  statusOptions?: { label: string; value: string }[]
  filterStatus: string
  onStatusChange: (value: string) => void
  selectedCount: number
  onRemoveSelected: () => void
}) {
  return (
    <div className='flex flex-col gap-3 border-b border-[#eadfdb] px-5 py-4 sm:flex-row sm:items-center sm:justify-between'>
      <div className='relative w-full sm:w-72 md:w-80'>
        <Search
          className='pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-[#7a6f74]'
          aria-hidden
        />
        <input
          className='h-10 w-full rounded-xl border border-[#eadfdb] bg-[#faf6f4]/60 ps-9 pe-3 text-sm text-[#241d20] outline-none transition-colors placeholder:text-[#7a6f74] focus:border-[#a52f47] focus:bg-white focus:ring-1 focus:ring-[#a52f47]/30'
          placeholder='جستجو در این فهرست...'
          value={query}
          onChange={e => onQueryChange(e.target.value)}
        />
      </div>

      <div className='flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center'>
        {statusOptions && (
          <select
            className='h-10 rounded-xl border border-[#eadfdb] bg-white px-3 text-sm text-[#241d20] outline-none transition-colors focus:border-[#a52f47] focus:ring-1 focus:ring-[#a52f47]/30'
            value={filterStatus}
            onChange={e => onStatusChange(e.target.value)}
          >
            <option value=''>همه وضعیت‌ها</option>
            {statusOptions.map(opt => (
              <option
                key={opt.value}
                value={opt.value}
              >
                {opt.label}
              </option>
            ))}
          </select>
        )}

        {selectedCount > 0 && (
          <button
            type='button'
            className='inline-flex h-10 items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 text-sm font-medium text-red-700 transition-colors hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400/40'
            onClick={onRemoveSelected}
          >
            <Trash2 className='size-4' /> حذف انتخاب‌شده‌ها
          </button>
        )}
      </div>
    </div>
  )
}
