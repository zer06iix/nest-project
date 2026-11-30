import type { AdminRow } from '@/lib/admin-data'

export type FieldType =
  | 'text'
  | 'number'
  | 'email'
  | 'url'
  | 'tel'
  | 'password'
  | 'textarea'
  | 'select'
  | 'checkbox'
  | 'date'

export type FieldDef = {
  key: string
  label: string
  type?: FieldType
  options?: { label: string; value: string }[]
  only?: 'add' | 'edit'
  required?: boolean
  pattern?: string
  patternMessage?: string
}

export type ListParams = {
  page: number
  limit: number
  search?: string
  status?: string
  role?: string
  isActive?: boolean
  categoryId?: string
  brandId?: string
  storeId?: string
  productId?: string
}

export type EntityConfig = {
  list: (p: ListParams) => Promise<any>
  create: (dto: any) => Promise<any>
  update: (id: string, dto: any) => Promise<any>
  remove: (id: string) => Promise<any>
  mapItem: (item: any) => AdminRow
  fields: FieldDef[]
  statusOptions?: { label: string; value: string }[]
}
