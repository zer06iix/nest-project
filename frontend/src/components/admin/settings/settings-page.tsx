'use client'

import { useEffect, useState } from 'react'
import { AdminFrame } from '@/components/admin/layout'
import { PageHeading } from '@/components/admin/shared/page-heading'
import { Badge } from '@/components/ui/badge'
import { fetchSettings, type Setting } from '@/lib/admin-api'
import { useIsDemo } from '@/lib/auth'
import { DEMO_SETTINGS } from '@/lib/admin-demo'
import { GeneralSettingsCard } from './general-settings-card'
import { SecuritySettingsCard } from './security-settings-card'
import { DemoNoticeModal } from '@/components/admin/crud/demo-notice-modal'

export function SettingsPage() {
  const isDemo = useIsDemo()
  const [settings, setSettings] = useState<Setting[]>([])
  const [loading, setLoading] = useState(true)
  const [saved, setSaved] = useState(false)
  const [notice, setNotice] = useState(false)

  useEffect(() => {
    setLoading(true)

    if (isDemo) {
      setSettings(DEMO_SETTINGS)
      setLoading(false)
      return
    }

    fetchSettings({ page: 1, limit: 50 })
      .then(data => setSettings(data.items ?? []))
      .catch(() => setSettings([]))
      .finally(() => setLoading(false))
  }, [isDemo])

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
          onSave={() => (isDemo ? setNotice(true) : setSaved(true))}
        />
        <SecuritySettingsCard />
      </div>

      {notice && <DemoNoticeModal onClose={() => setNotice(false)} />}
    </AdminFrame>
  )
}
