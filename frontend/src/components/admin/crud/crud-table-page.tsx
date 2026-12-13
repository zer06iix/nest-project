'use client'

import { Plus } from 'lucide-react'
import { AdminFrame } from '@/components/admin/layout'
import { CARD } from '@/components/admin/overview/theme'
import { PageHeading } from '@/components/admin/shared/page-heading'
import { cn } from '@/lib/utils'
import type { EntityKey } from '@/lib/admin-data'
import { CrudFormModal } from './crud-form-modal'
import { CrudPagination } from './crud-pagination'
import { CrudTable } from './crud-table'
import { CrudToolbar } from './crud-toolbar'
import { useCrudTable } from './use-crud-table'

export function CrudTablePage({ entity, title }: { entity: EntityKey; title: string }) {
  const crud = useCrudTable(entity)

  return (
    <AdminFrame title={title}>
      <div className='mx-auto flex max-w-[1500px] flex-col gap-6 px-4 py-6 md:px-8 md:py-8'>
        <PageHeading
          eyebrow='مدیریت داده‌ها'
          title={title}
          description='مدیریت، بررسی و ویرایش رکوردهای پلتفرم'
          action={
            <button
              type='button'
              className='inline-flex items-center gap-2 rounded-xl bg-[#a52f47] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#8e263b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a52f47]/40 disabled:pointer-events-none disabled:opacity-50'
              onClick={crud.openAdd}
            >
              <Plus className='size-4' /> افزودن مورد جدید
            </button>
          }
        />

        <div className={cn(CARD, 'overflow-hidden')}>
          <CrudToolbar
            query={crud.query}
            onQueryChange={crud.changeQuery}
            statusOptions={crud.isDemo ? undefined : crud.entityConfig?.statusOptions}
            filterStatus={crud.filterStatus}
            onStatusChange={crud.changeStatus}
            selectedCount={crud.selected.length}
            onRemoveSelected={crud.removeSelected}
          />

          {crud.loading ? (
            <div className='flex h-64 items-center justify-center'>
              <div className='text-sm text-[#7a6f74]'>در حال بارگذاری...</div>
            </div>
          ) : (
            <CrudTable
              rows={crud.rows}
              selected={crud.selected}
              onSelectedChange={crud.setSelected}
              onEdit={crud.openEdit}
              onRemove={crud.handleRemove}
              demo={crud.isDemo}
            />
          )}

          <CrudPagination
            shown={crud.rows.length}
            total={crud.total}
            page={crud.page}
            limit={crud.limit}
            onPageChange={crud.setPage}
          />
        </div>
      </div>

      {crud.modal && (
        <CrudFormModal
          title={title}
          mode={crud.modalMode}
          entityConfig={crud.entityConfig}
          fields={crud.visibleFields}
          form={crud.form}
          onFieldChange={crud.setField}
          saving={crud.saving}
          onSubmit={crud.handleSubmit}
          onClose={crud.closeModal}
        />
      )}
    </AdminFrame>
  )
}
