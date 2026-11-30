'use client'

import type { FormEvent } from 'react'
import { Plus, X } from 'lucide-react'
import type { EntityConfig, FieldDef } from './types'

const INPUT_CLASS =
  'block w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-ring focus:ring-1 focus:ring-ring'

function FieldInput({
  field,
  value,
  onChange,
}: {
  field: FieldDef
  value: string
  onChange: (value: string) => void
}) {
  const id = `field-${field.key}`
  const isSelect = field.type === 'select'

  if (isSelect) {
    return (
      <select
        id={id}
        className={INPUT_CLASS}
        value={value}
        onChange={e => onChange(e.target.value)}
      >
        {field.options?.map(opt => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    )
  }

  if (field.type === 'textarea') {
    return (
      <textarea
        id={id}
        rows={3}
        className={INPUT_CLASS}
        value={value}
        onChange={e => onChange(e.target.value)}
      />
    )
  }

  if (field.type === 'checkbox') {
    return (
      <div className='flex items-center gap-2'>
        <input
          id={id}
          type='checkbox'
          className='rounded border-input bg-background text-ring focus:ring-ring'
          checked={value === 'true'}
          onChange={e => onChange(String(e.target.checked))}
        />
        <label htmlFor={id} className='text-xs text-muted-foreground'>
          فعال
        </label>
      </div>
    )
  }

  const inputType = field.type === 'password' ? 'password' : field.type

  return (
    <input
      id={id}
      type={inputType}
      className={INPUT_CLASS}
      value={value}
      onChange={e => onChange(e.target.value)}
    />
  )
}

export function CrudFormModal({
  title,
  mode,
  entityConfig,
  fields,
  form,
  onFieldChange,
  error,
  saving,
  onSubmit,
  onClose,
}: {
  title: string
  mode: 'add' | 'edit'
  entityConfig: EntityConfig | null
  fields: FieldDef[]
  form: Record<string, string>
  onFieldChange: (key: string, value: string) => void
  error: string
  saving: boolean
  onSubmit: (e: FormEvent) => void
  onClose: () => void
}) {
  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center p-4'>
      <div
        className='absolute inset-0 bg-black/40 backdrop-blur-sm'
        onClick={onClose}
      />
      <div className='relative w-full max-w-md max-h-[90vh] overflow-y-auto rounded-lg border border-input bg-background p-6 shadow-lg'>
        <button
          type='button'
          className='absolute top-3 right-3 size-7 rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground'
          onClick={onClose}
        >
          <X className='size-4' />
        </button>
        <div className='flex h-8 w-8 items-center justify-center rounded-lg bg-[#fff0ed] text-[#a52f47] font-black mb-3'>
          <Plus />
        </div>
        <h3 className='text-lg font-bold text-foreground'>
          {mode === 'add' ? `افزودن ${title}` : 'ویرایش رکورد'}
        </h3>
        <p className='text-xs text-muted-foreground mt-1 mb-5'>ثبت اطلاعات از طریق سرور</p>

        {entityConfig ? (
          <form className='space-y-3' onSubmit={onSubmit}>
            {fields.map(f => (
              <div key={f.key} className='text-left'>
                <label
                  htmlFor={`field-${f.key}`}
                  className='block text-xs font-medium text-muted-foreground mb-1'
                >
                  {f.label}
                  {f.required && mode === 'add' && <span className='text-red-600'> *</span>}
                </label>
                <FieldInput
                  field={f}
                  value={form[f.key] ?? ''}
                  onChange={value => onFieldChange(f.key, value)}
                />
              </div>
            ))}

            {error && <p className='text-xs text-red-600'>{error}</p>}

            <div className='flex items-center justify-end gap-2 mt-5'>
              <button
                type='button'
                className='rounded-lg border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2'
                onClick={onClose}
              >
                انصراف
              </button>
              <button
                type='submit'
                disabled={saving}
                className='rounded-lg border border-primary bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50'
              >
                {saving ? 'در حال ثبت...' : 'ثبت'}
              </button>
            </div>
          </form>
        ) : (
          <div className='text-center'>
            <p className='text-xs text-muted-foreground'>
              در حال حاضر برای این بخش دسترسی به سرور وجود ندارد.
            </p>
            <div className='mt-5'>
              <button
                type='button'
                className='rounded-lg border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm hover:bg-accent'
                onClick={onClose}
              >
                بستن
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
