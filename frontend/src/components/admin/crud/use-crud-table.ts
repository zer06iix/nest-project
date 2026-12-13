'use client'

import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { rowsFor, type AdminRow, type EntityKey } from '@/lib/admin-data'
import { useIsDemo } from '@/lib/auth'
import { notifyDemo } from '@/lib/notify'
import { ENTITY_CONFIGS } from './entity-configs'
import type { EntityConfig } from './types'

const PAGE_SIZE = 20

export function useCrudTable(entity: EntityKey) {
  const isDemo = useIsDemo()
  const [rows, setRows] = useState<AdminRow[]>([])
  const [rawItems, setRawItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [filterStatus, setFilterStatus] = useState('')
  const [selected, setSelected] = useState<string[]>([])
  const [demoNotice, setDemoNotice] = useState(false)

  const [modal, setModal] = useState(false)
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState('')
  const [removeError, setRemoveError] = useState('')
  const [saving, setSaving] = useState(false)

  const entityConfig: EntityConfig | null = ENTITY_CONFIGS[entity] ?? null

  const blockDemo = () => {
    if (isDemo) notifyDemo()
    return isDemo
  }

  const load = useCallback(async () => {
    setLoading(true)

    if (isDemo) {
      const all = rowsFor(entity)
      setRawItems([])
      setRows(all)
      setTotal(all.length)
      setLoading(false)
      return
    }

    if (!entityConfig) {
      setLoading(false)
      return
    }

    try {
      const data = await entityConfig.list({
        page,
        limit: PAGE_SIZE,
        search: query || undefined,
        status: filterStatus || undefined,
      })
      const items: any[] = data.items ?? []
      setRawItems(items)
      setRows(items.map(entityConfig.mapItem))
      setTotal(data.total ?? 0)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'دریافت اطلاعات با خطا مواجه شد.', {
        id: 'crud-load-error',
      })
    } finally {
      setLoading(false)
    }
  }, [isDemo, entity, entityConfig, page, query, filterStatus])

  useEffect(() => {
    void load()
  }, [load])

  const filtered = useMemo(
    () => rows.filter(row => `${row.name} ${row.subtitle}`.includes(query)),
    [rows, query]
  )

  const visibleFields = useMemo(
    () => (entityConfig?.fields ?? []).filter(field => !field.only || field.only === modalMode),
    [entityConfig, modalMode]
  )

  const changeQuery = (value: string) => {
    setQuery(value)
    setPage(1)
  }

  const changeStatus = (value: string) => {
    setFilterStatus(value)
    setPage(1)
  }

  const setField = (key: string, value: string) => {
    setForm(previous => {
      const updated = { ...previous, [key]: value }
      // Auto-generate slug from name when slug field exists and is empty
      if (key === 'name' && updated.slug !== undefined && !updated.slug) {
        updated.slug = value
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '')
      }
      return updated
    })
  }

  const openAdd = () => {
    if (blockDemo()) return

    const initial: Record<string, string> = {}
    entityConfig?.fields.forEach(field => {
      initial[field.key] = field.type === 'select' ? (field.options?.[0]?.value ?? '') : ''
    })
    setForm(initial)
    setFormError('')
    setModalMode('add')
    setEditingId(null)
    setModal(true)
  }

  const openEdit = (id: string) => {
    if (blockDemo()) return

    const raw = rawItems.find(item => item.id === id)
    const initial: Record<string, string> = {}
    entityConfig?.fields.forEach(field => {
      const value = raw?.[field.key]
      initial[field.key] = value === null || value === undefined ? '' : String(value)
    })
    setForm(initial)
    setFormError('')
    setModalMode('edit')
    setEditingId(id)
    setModal(true)
  }

  const closeModal = () => {
    setModal(false)
    setModalMode('add')
    setEditingId(null)
    setFormError('')
  }

  const handleRemove = async (id: string, silent = false) => {
    if (blockDemo()) return false
    if (!entityConfig) {
      toast.error('امکان حذف این مورد در حال حاضر وجود ندارد.', { id: 'crud-unavailable' })
      return false
    }

    setRemoveError('')
    try {
      await entityConfig.remove(id)
      setRows(previous => previous.filter(row => row.id !== id))
      setTotal(previous => Math.max(0, previous - 1))
      if (!silent) {
        toast.success('رکورد با موفقیت حذف شد.', { id: 'crud-remove-success' })
      }
      return true
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'حذف رکورد انجام نشد. لطفاً دوباره تلاش کنید.'
      setRemoveError(msg)
      toast.error(msg, { id: 'crud-remove-error' })
      return false
    }
  }

  const removeSelected = async () => {
    if (blockDemo()) return

    const ids = [...selected]
    if (ids.length === 0) return

    const results = await Promise.all(ids.map(id => handleRemove(id, true)))
    const removedCount = results.filter(Boolean).length
    setSelected([])

    if (removedCount > 0) {
      toast.success(`${removedCount.toLocaleString('fa-IR')} مورد انتخاب‌شده با موفقیت حذف شد.`, {
        id: 'crud-remove-success',
      })
    }
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (blockDemo()) return
    if (!entityConfig) {
      toast.error('امکان ثبت این مورد در حال حاضر وجود ندارد.', { id: 'crud-unavailable' })
      return
    }

    if (modalMode === 'add') {
      const missing = visibleFields.find(field => field.required && !form[field.key]?.trim())
      if (missing) {
        const msg = `فیلد «${missing.label}» الزامی است.`
        setFormError(msg)
        toast.error(msg, { id: 'crud-form-error' })
        return
      }
    }

    // Validate field patterns before sending to server
    for (const field of visibleFields) {
      const value = form[field.key]?.trim()
      if (field.pattern && value && !new RegExp(field.pattern).test(value)) {
        const msg = field.patternMessage || `قالب فیلد «${field.label}» معتبر نیست.`
        setFormError(msg)
        toast.error(msg, { id: 'crud-form-error' })
        return
      }
    }

    const payload: Record<string, string | number | boolean> = {}
    visibleFields.forEach(field => {
      const value = form[field.key]?.trim() ?? ''
      if (value === '') return
      if (field.type === 'checkbox') {
        payload[field.key] = value === 'true'
        return
      }
      payload[field.key] = field.type === 'number' ? Number(value) : value
    })

    setSaving(true)
    setFormError('')

    try {
      if (modalMode === 'add') {
        await entityConfig.create(payload)
      } else if (editingId) {
        await entityConfig.update(editingId, payload)
      }

      closeModal()
      await load()
      toast.success(
        modalMode === 'add' ? 'مورد جدید با موفقیت اضافه شد.' : 'تغییرات با موفقیت ثبت شد.',
        { id: 'crud-save-success' }
      )
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'ذخیره اطلاعات انجام نشد. لطفاً دوباره تلاش کنید.'
      setFormError(msg)
      toast.error(msg, { id: 'crud-form-error' })
    } finally {
      setSaving(false)
    }
  }

  return {
    entityConfig,
    rows: filtered,
    loading,
    query,
    changeQuery,
    filterStatus,
    changeStatus,
    page,
    setPage,
    limit: PAGE_SIZE,
    total,
    selected,
    setSelected,
    modal,
    modalMode,
    form,
    setField,
    formError,
    removeError,
    saving,
    visibleFields,
    openAdd,
    openEdit,
    closeModal,
    handleRemove,
    removeSelected,
    handleSubmit,
    isDemo,
    demoNotice,
    closeDemoNotice: () => setDemoNotice(false),
  }
}
