import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react'
import { ActionButton } from '@/components/ui/action-button'
import type { AdminRow } from '@/lib/admin-data'
import { notifySoon } from '@/lib/notify'
import { DemoBadge } from '@/components/admin/overview/demo-badge'

function statusClass(status: string) {
  if (status === 'فعال' || status === 'تأیید شده') {
    return 'border-[#cce6db] bg-[#eef8f3] text-success'
  }
  if (status === 'در انتظار بررسی') {
    return 'border-[#f1dfc2] bg-warning-wash text-warning-ink'
  }
  return 'border-[#f2d0d7] bg-brand-wash text-brand'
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
          <tr className='border-b border-line bg-canvas/70 text-xs font-semibold text-ink-sub'>
            <th className='w-11 px-4 py-3.5 text-center'>
              <input
                type='checkbox'
                aria-label='انتخاب همه'
                className='size-4 cursor-pointer rounded border-[#d5c6c0] accent-brand'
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

        <tbody className='divide-y divide-line/70'>
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={6}
                className='px-4 py-12 text-center text-sm text-ink-muted'
              >
                رکوردی برای نمایش یافت نشد.
              </td>
            </tr>
          ) : (
            rows.map(row => (
              <tr
                key={row.id}
                className='transition-colors hover:bg-canvas-light'
              >
                <td className='w-11 px-4 py-3.5 text-center align-middle'>
                  <input
                    type='checkbox'
                    aria-label={`انتخاب ${row.name}`}
                    className='size-4 cursor-pointer rounded border-[#d5c6c0] accent-brand'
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
                    <span className='flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-sm font-bold text-brand'>
                      {row.name.slice(0, 1)}
                    </span>
                    <div className='min-w-0'>
                      <div className='flex items-center gap-2'>
                        <b className='truncate text-sm font-semibold text-ink'>{row.name}</b>
                        {demo && <DemoBadge />}
                      </div>
                      <small className='mt-0.5 block truncate text-xs text-ink-muted'>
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
                <td className='whitespace-nowrap px-4 py-3.5 align-middle text-xs text-ink-sub'>
                  {row.meta}
                </td>
                <td className='whitespace-nowrap px-4 py-3.5 align-middle text-xs font-semibold text-success'>
                  {row.value}
                </td>
                <td className='whitespace-nowrap px-4 py-3.5 align-middle'>
                  <div className='flex items-center justify-end gap-1'>
                    <ActionButton
                      type='button'
                      title='ویرایش'
                      aria-label='ویرایش'
                      variant='icon'
                      size='icon'
                      className='transition-colors hover:bg-canvas hover:text-ink'
                      onClick={() => onEdit(row.id)}
                    >
                      <Pencil className='size-4' />
                    </ActionButton>
                    <ActionButton
                      type='button'
                      title='حذف'
                      aria-label='حذف'
                      variant='icon'
                      size='icon'
                      className='transition-colors hover:bg-brand-wash hover:text-brand'
                      onClick={() => onRemove(row.id)}
                    >
                      <Trash2 className='size-4' />
                    </ActionButton>
                    <ActionButton
                      type='button'
                      title='جزئیات'
                      aria-label='جزئیات'
                      variant='icon'
                      size='icon'
                      className='transition-colors hover:bg-canvas hover:text-ink'
                      onClick={() => notifySoon('جزئیات رکورد')}
                    >
                      <MoreHorizontal className='size-4' />
                    </ActionButton>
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
