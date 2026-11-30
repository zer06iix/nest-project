'use client'

import { Plus } from 'lucide-react'
import { AdminFrame } from '@/components/admin/layout'
import { PageHeading } from '@/components/admin/shared/page-heading'
import type { EntityKey } from '@/lib/admin-data'
import { CrudFormModal } from './crud-form-modal'
import { CrudPagination } from './crud-pagination'
import { CrudTable } from './crud-table'
import { CrudToolbar } from './crud-toolbar'
import { DemoNoticeModal } from './demo-notice-modal'
import { useCrudTable } from './use-crud-table'

export function CrudTablePage({ entity, title }: { entity: EntityKey; title: string }) {
  const crud = useCrudTable(entity)

  return (
    <AdminFrame title={title}>
      {crud.removeError && (
        <div className='mb-4 p-3 rounded-lg border border-red-200 bg-red-50 text-red-800 text-sm'>
          {crud.removeError}
        </div>
      )}
      <PageHeading
        eyebrow='مدیریت داده‌ها'
        title={title}
        description='مدیریت، بررسی و ویرایش رکوردهای پلتفرم'
        action={
          <button
            className='inline-flex items-center gap-2 rounded-lg border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50'
            onClick={crud.openAdd}
          >
            <Plus /> افزودن مورد جدید
          </button>
        }
      />

      <div className='rounded-lg border border-input bg-background'>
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
            <div className='text-muted-foreground text-sm'>در حال بارگذاری...</div>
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

      {crud.modal && (
        <CrudFormModal
          title={title}
          mode={crud.modalMode}
          entityConfig={crud.entityConfig}
          fields={crud.visibleFields}
          form={crud.form}
          onFieldChange={crud.setField}
          error={crud.formError}
          saving={crud.saving}
          onSubmit={crud.handleSubmit}
          onClose={crud.closeModal}
        />
      )}

      {crud.demoNotice && <DemoNoticeModal onClose={crud.closeDemoNotice} />}
    </AdminFrame>
  )
}
