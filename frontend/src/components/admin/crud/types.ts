import type { AdminRow } from '@/lib/admin-data'

export type FieldDef = {
  key: string
  label: string
  type?: 'text' | 'number' | 'textarea' | 'select'
  options?: { label: string; value: string }[]
  only?: 'add' | 'edit'
  required?: boolean
}

export type ListParams = {
  page: number
  limit: number
  search?: string
  status?: string
  role?: string
  isActive?: boolean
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
