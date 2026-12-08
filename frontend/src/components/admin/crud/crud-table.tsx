import { MoreHorizontal, Trash2 } from 'lucide-react'
import type { AdminRow } from '@/lib/admin-data'
import { notifySoon } from '@/lib/notify'
import { DemoBadge } from '@/components/admin/overview/demo-badge'

function statusClass(status: string) {
  if (status === 'فعال' || status === 'تأیید شده') {
    return 'border-green-200 bg-green-100 text-green-800'
  }
  if (status === 'در انتظار بررسی') return 'border-amber-200 bg-amber-100 text-amber-800'
  return 'border-red-200 bg-red-100 text-red-800'
}

export function CrudTable({
  rows,
  selected,
  onSelectedChange,
  onEdit,
  onRemove,
  demo = false,
}: {
  rows: AdminRow[]
  selected: string[]
  onSelectedChange: (ids: string[]) => void
  onEdit: (id: string) => void
  onRemove: (id: string) => void
  demo?: boolean
}) {
  return (
    <div className='overflow-x-auto'>
      <table className='w-full text-left caption-bottom small'>
        <thead>
          <tr>
            <th className='h-11'>
              <input
                type='checkbox'
                checked={selected.length === rows.length && rows.length > 0}
                onChange={event =>
                  onSelectedChange(event.target.checked ? rows.map(row => row.id) : [])
                }
              />
            </th>
            <th className='h-11'>نام / عنوان</th>
            <th className='h-11'>وضعیت</th>
            <th className='h-11'>اطلاعات تکمیلی</th>
            <th className='h-11'>شاخص عملکرد</th>
            <th className='h-11'>عملیات</th>
          </tr>
        </thead>

        <tbody>
          {rows.map(row => (
            <tr
              key={row.id}
              className='border-b border-border last:border-0'
            >
              <td className='h-11'>
                <input
                  type='checkbox'
                  checked={selected.includes(row.id)}
                  onChange={event =>
                    onSelectedChange(
                      event.target.checked
                        ? [...selected, row.id]
                        : selected.filter(id => id !== row.id)
                    )
                  }
                />
              </td>
              <td className='h-11'>
                <div className='flex items-center gap-2'>
                  <span className='flex size-5 items-center justify-center rounded-md bg-[#fff0ed] text-xs font-bold text-[#a52f47]'>
                    {row.name.slice(0, 1)}
                  </span>
                  <div className='min-w-0'>
                    <div className='flex items-center gap-2'>
                      <b className='truncate text-sm text-foreground'>{row.name}</b>
                      {demo && <DemoBadge />}
                    </div>
                    <small className='truncate text-xs text-muted-foreground'>{row.subtitle}</small>
                  </div>
                </div>
              </td>
              <td className='h-11'>
                <span
                  className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold ${statusClass(row.status)}`}
                >
                  {row.status}
                </span>
              </td>
              <td className='h-11 text-xs text-muted-foreground'>{row.meta}</td>
              <td className='h-11 text-xs font-semibold text-green-700'>{row.value}</td>
              <td className='h-11'>
                <div className='flex items-center gap-1'>
                  <button
                    type='button'
                    title='ویرایش'
                    className='size-6 rounded-md p-0 text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                    onClick={() => onEdit(row.id)}
                  >
                    ویرایش
                  </button>
                  <button
                    type='button'
                    title='حذف'
                    className='size-6 rounded-md p-0 text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                    onClick={() => onRemove(row.id)}
                  >
                    <Trash2 className='size-4' />
                  </button>
                  <button
                    type='button'
                    title='جزئیات'
                    aria-label='جزئیات'
                    className='size-6 rounded-md p-0 text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                    onClick={() => notifySoon('جزئیات رکورد')}
                  >
                    <MoreHorizontal className='size-4' />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
