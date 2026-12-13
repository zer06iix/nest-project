import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react'
import type { AdminRow } from '@/lib/admin-data'
import { notifySoon } from '@/lib/notify'
import { DemoBadge } from '@/components/admin/overview/demo-badge'

function statusClass(status: string) {
  if (status === 'فعال' || status === 'تأیید شده') {
    return 'border-[#cce6db] bg-[#eef8f3] text-[#2f8f6b]'
  }
  if (status === 'در انتظار بررسی') {
    return 'border-[#f1dfc2] bg-[#fbf3e6] text-[#8a5a12]'
  }
  return 'border-[#f2d0d7] bg-[#fdf2f4] text-[#a52f47]'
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
      <table className='w-full border-collapse text-right text-sm'>
        <thead>
          <tr className='border-b border-[#eadfdb] bg-[#faf6f4]/70 text-xs font-semibold text-[#5f5559]'>
            <th className='w-11 px-4 py-3.5 text-center'>
              <input
                type='checkbox'
                aria-label='انتخاب همه'
                className='size-4 cursor-pointer rounded border-[#d5c6c0] accent-[#a52f47]'
                checked={selected.length === rows.length && rows.length > 0}
                onChange={event =>
                  onSelectedChange(event.target.checked ? rows.map(row => row.id) : [])
                }
              />
            </th>
            <th className='whitespace-nowrap px-4 py-3.5'>نام / عنوان</th>
            <th className='whitespace-nowrap px-4 py-3.5'>وضعیت</th>
            <th className='whitespace-nowrap px-4 py-3.5'>اطلاعات تکمیلی</th>
            <th className='whitespace-nowrap px-4 py-3.5'>شاخص عملکرد</th>
            <th className='whitespace-nowrap px-4 py-3.5 text-left'>عملیات</th>
          </tr>
        </thead>

        <tbody className='divide-y divide-[#eadfdb]/70'>
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={6}
                className='px-4 py-12 text-center text-sm text-[#7a6f74]'
              >
                رکوردی برای نمایش یافت نشد.
              </td>
            </tr>
          ) : (
            rows.map(row => (
              <tr
                key={row.id}
                className='transition-colors hover:bg-[#fffaf9]'
              >
                <td className='w-11 px-4 py-3.5 text-center align-middle'>
                  <input
                    type='checkbox'
                    aria-label={`انتخاب ${row.name}`}
                    className='size-4 cursor-pointer rounded border-[#d5c6c0] accent-[#a52f47]'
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
                <td className='px-4 py-3.5 align-middle'>
                  <div className='flex items-center gap-3'>
                    <span className='flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#fff0ed] text-sm font-bold text-[#a52f47]'>
                      {row.name.slice(0, 1)}
                    </span>
                    <div className='min-w-0'>
                      <div className='flex items-center gap-2'>
                        <b className='truncate text-sm font-semibold text-[#241d20]'>{row.name}</b>
                        {demo && <DemoBadge />}
                      </div>
                      <small className='mt-0.5 block truncate text-xs text-[#7a6f74]'>
                        {row.subtitle}
                      </small>
                    </div>
                  </div>
                </td>
                <td className='whitespace-nowrap px-4 py-3.5 align-middle'>
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusClass(row.status)}`}
                  >
                    {row.status}
                  </span>
                </td>
                <td className='whitespace-nowrap px-4 py-3.5 align-middle text-xs text-[#5f5559]'>
                  {row.meta}
                </td>
                <td className='whitespace-nowrap px-4 py-3.5 align-middle text-xs font-semibold text-[#2f8f6b]'>
                  {row.value}
                </td>
                <td className='whitespace-nowrap px-4 py-3.5 align-middle'>
                  <div className='flex items-center justify-end gap-1'>
                    <button
                      type='button'
                      title='ویرایش'
                      aria-label='ویرایش'
                      className='inline-flex size-8 items-center justify-center rounded-lg text-[#6b6065] transition-colors hover:bg-[#faf6f4] hover:text-[#241d20]'
                      onClick={() => onEdit(row.id)}
                    >
                      <Pencil className='size-4' />
                    </button>
                    <button
                      type='button'
                      title='حذف'
                      aria-label='حذف'
                      className='inline-flex size-8 items-center justify-center rounded-lg text-[#6b6065] transition-colors hover:bg-[#fdf2f4] hover:text-[#a52f47]'
                      onClick={() => onRemove(row.id)}
                    >
                      <Trash2 className='size-4' />
                    </button>
                    <button
                      type='button'
                      title='جزئیات'
                      aria-label='جزئیات'
                      className='inline-flex size-8 items-center justify-center rounded-lg text-[#6b6065] transition-colors hover:bg-[#faf6f4] hover:text-[#241d20]'
                      onClick={() => notifySoon('جزئیات رکورد')}
                    >
                      <MoreHorizontal className='size-4' />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}
