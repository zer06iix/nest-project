'use client'

import { useEffect, useState } from 'react'
import { AdminFrame } from '@/components/admin/layout'
import { PageHeading } from '@/components/admin/shared/page-heading'
import { Badge } from '@/components/ui/badge'
import { fetchSettings, type Setting } from '@/lib/admin-api'
import { GeneralSettingsCard } from './general-settings-card'
import { SecuritySettingsCard } from './security-settings-card'

export function SettingsPage() {
  const [settings, setSettings] = useState<Setting[]>([])
  const [loading, setLoading] = useState(true)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    fetchSettings({ page: 1, limit: 50 })
      .then(data => setSettings(data.items ?? []))
      .finally(() => setLoading(false))
  }, [])

  return (
    <AdminFrame title='تنظیمات عمومی'>
      <PageHeading
        eyebrow='پیکربندی پلتفرم'
        title='تنظیمات عمومی'
        description='کنترل رفتارهای عمومی، اطلاعیه‌ها و دسترسی‌های پیش‌فرض.'
        action={
          saved && (
            <Badge
              variant='success'
              size='sm'
            >
              ذخیره شد
            </Badge>
          )
        }
      />

      <div className='grid gap-6 lg:grid-cols-2'>
        <GeneralSettingsCard
          settings={settings}
          loading={loading}
          onSave={() => setSaved(true)}
        />
        <SecuritySettingsCard />
      </div>
    </AdminFrame>
  )
}
