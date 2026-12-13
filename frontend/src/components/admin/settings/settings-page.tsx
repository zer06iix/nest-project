'use client'

import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { AdminFrame } from '@/components/admin/layout'
import { PageHeading } from '@/components/admin/shared/page-heading'
import { fetchSettings, type Setting } from '@/lib/admin-api'
import { useIsDemo } from '@/lib/auth'
import { DEMO_SETTINGS } from '@/lib/admin-demo'
import { notifyDemo } from '@/lib/notify'
import { GeneralSettingsCard } from './general-settings-card'
import { SecuritySettingsCard } from './security-settings-card'

export function SettingsPage() {
  const isDemo = useIsDemo()
  const [settings, setSettings] = useState<Setting[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)

    if (isDemo) {
      setSettings(DEMO_SETTINGS)
      setLoading(false)
      return
    }

    fetchSettings({ page: 1, limit: 50 })
      .then(data => setSettings(data.items ?? []))
      .catch(() => {
        setSettings([])
        toast.error('دریافت تنظیمات ناموفق بود.', { id: 'settings-load-error' })
      })
      .finally(() => setLoading(false))
  }, [isDemo])

  const handleSave = () => {
    if (isDemo) {
      notifyDemo()
      return
    }
    toast.success('تنظیمات با موفقیت ذخیره شد.', { id: 'settings-saved' })
  }

  return (
    <AdminFrame title='تنظیمات عمومی'>
      <div className='mx-auto flex max-w-[1500px] flex-col gap-6 px-4 py-6 md:px-8 md:py-8'>
        <PageHeading
          eyebrow='پیکربندی پلتفرم'
          title='تنظیمات عمومی'
          description='کنترل رفتارهای عمومی، اطلاعیه‌ها و دسترسی‌های پیش‌فرض.'
        />

        <div className='grid gap-6 lg:grid-cols-2'>
          <GeneralSettingsCard
            settings={settings}
            loading={loading}
            onSave={handleSave}
          />
          <SecuritySettingsCard />
        </div>
      </div>
    </AdminFrame>
  )
}
