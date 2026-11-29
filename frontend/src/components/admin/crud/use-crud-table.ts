'use client'

import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react'
import type { AdminRow, EntityKey } from '@/lib/admin-data'
import { ENTITY_CONFIGS } from './entity-configs'
import type { EntityConfig } from './types'

const PAGE_SIZE = 20

export function useCrudTable(entity: EntityKey) {
  const [rows, setRows] = useState<AdminRow[]>([])
  const [rawItems, setRawItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [filterStatus, setFilterStatus] = useState('')
  const [selected, setSelected] = useState<string[]>([])

  const [modal, setModal] = useState(false)
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState('')
  const [saving, setSaving] = useState(false)

  const entityConfig: EntityConfig | null = ENTITY_CONFIGS[entity] ?? null

  const load = useCallback(async () => {
    if (!entityConfig) {
      setLoading(false)
      return
    }
    setLoading(true)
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
    } finally {
      setLoading(false)
    }
  }, [entityConfig, page, query, filterStatus])

  useEffect(() => {
    load()
  }, [load])

  const filtered = useMemo(
    () => rows.filter(r => `${r.name} ${r.subtitle}`.includes(query)),
    [rows, query]
  )

  const visibleFields = useMemo(
    () => (entityConfig?.fields ?? []).filter(f => !f.only || f.only === modalMode),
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

  const setField = (key: string, value: string) => setForm(prev => ({ ...prev, [key]: value }))

  const openAdd = () => {
    const initial: Record<string, string> = {}
    entityConfig?.fields.forEach(f => {
      initial[f.key] = f.type === 'select' ? (f.options?.[0]?.value ?? '') : ''
    })
    setForm(initial)
    setFormError('')
    setModalMode('add')
    setEditingId(null)
    setModal(true)
  }

  const openEdit = (id: string) => {
    const raw = rawItems.find(item => item.id === id)
    const initial: Record<string, string> = {}
    entityConfig?.fields.forEach(f => {
      const v = raw?.[f.key]
      initial[f.key] = v === null || v === undefined ? '' : String(v)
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

  const handleRemove = async (id: string) => {
    if (!entityConfig) return
    try {
      await entityConfig.remove(id)
      setRows(v => v.filter(r => r.id !== id))
      setTotal(prev => Math.max(0, prev - 1))
    } catch {}
  }

  const removeSelected = () => {
    const ids = [...selected]
    Promise.all(ids.map(id => handleRemove(id))).then(() => setSelected([]))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!entityConfig) return

    if (modalMode === 'add') {
      const missing = visibleFields.find(f => f.required && !form[f.key]?.trim())
      if (missing) {
        setFormError(`فیلد «${missing.label}» الزامی است.`)
        return
      }
    }

    const payload: Record<string, string | number> = {}
    visibleFields.forEach(f => {
      const value = form[f.key]?.trim() ?? ''
      if (value === '') return
      payload[f.key] = f.type === 'number' ? Number(value) : value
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
      load()
    } catch {
      setFormError('ذخیره اطلاعات انجام نشد. لطفاً دوباره تلاش کنید.')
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
    saving,
    visibleFields,
    openAdd,
    openEdit,
    closeModal,
    handleRemove,
    removeSelected,
    handleSubmit,
  }
}
