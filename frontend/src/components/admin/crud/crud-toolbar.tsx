import { Trash2 } from 'lucide-react'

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
    <div className='border-b border-border px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3'>
      <div className='flex w-full sm:w-auto items-center gap-2'>
        <span className='size-5'>🔍</span>
        <input
          className='flex-1 block w-min rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-ring focus:ring-1 focus:ring-ring'
          placeholder='جستجو در این فهرست...'
          value={query}
          onChange={e => onQueryChange(e.target.value)}
        />
      </div>

      <div className='flex flex-col sm:flex-row gap-3 w-full sm:w-auto'>
        {statusOptions && (
          <select
            className='rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-ring focus:ring-1 focus:ring-ring'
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
            className='inline-flex items-center gap-2 rounded-lg border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2'
            onClick={onRemoveSelected}
          >
            <Trash2 /> حذف انتخاب‌شده‌ها
          </button>
        )}
      </div>
    </div>
  )
}
