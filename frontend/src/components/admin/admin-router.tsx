'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth'
import { AdminFrame } from '@/components/admin/layout'
import { PageHeading } from '@/components/admin/shared/page-heading'
import { PageLoading } from '@/components/admin/shared/page-loading'
import { AnalyticsPage } from './analytics/analytics-page'
import { AuditLogsPage } from './audit-logs/audit-logs-page'
import { CrudTablePage } from './crud/crud-table-page'
import { DEFAULT_SECTION, ENTITY_SECTIONS } from './crud/entity-sections'
import { FinancialReportPage } from './financial/financial-report-page'
import { OverviewPage } from './overview/overview-page'
import { PriceHistoryPage } from './price-history/price-history-page'
import { SettingsPage } from './settings/settings-page'

function UnavailablePage({ title }: { title: string }) {
  return (
    <AdminFrame title={title}>
      <div className='mx-auto flex max-w-[1500px] flex-col gap-6 px-4 py-6 md:px-8 md:py-8'>
        <PageHeading
          eyebrow='داده در دسترس نیست'
          title={title}
          description='داده‌ای برای نمایش وجود ندارد'
        />
      </div>
    </AdminFrame>
  )
}

function NotFoundPage() {
  return (
    <AdminFrame title='صفحه یافت نشد'>
      <div className='mx-auto flex max-w-[1500px] flex-col gap-6 px-4 py-6 md:px-8 md:py-8'>
        <PageHeading
          eyebrow='خطای ۴۰۴'
          title='صفحه یافت نشد'
          description='صفحه مورد نظر وجود ندارد.'
        />
      </div>
    </AdminFrame>
  )
}

export function AdminRouter({ section = 'dashboard' }: { section?: string }) {
  const { user, loading } = useAuth()
  const router = useRouter()
  const authorized = user?.role === 'admin'
  const isDemo = user?.isDemo === true

  useEffect(() => {
    if (!loading && (!authorized || section === 'login')) {
      router.replace('/login')
    }
  }, [loading, authorized, router, section])

  if (loading || !authorized || section === 'login') {
    return (
      <PageLoading
        title='بررسی دسترسی'
        message='در حال بررسی دسترسی...'
      />
    )
  }

  if (section === 'dashboard') return <OverviewPage />
  if (section === 'analytics') return <AnalyticsPage />
  if (section === 'audit-logs') return <AuditLogsPage />
  if (section === 'settings') return <SettingsPage />
  if (section === 'price-history') {
    return isDemo ? <PriceHistoryPage /> : <UnavailablePage title='تاریخچه قیمت' />
  }
  if (section === 'financial') {
    return isDemo ? <FinancialReportPage /> : <UnavailablePage title='گزارش‌های مالی' />
  }

  const config = ENTITY_SECTIONS[section]
  if (!config) return <NotFoundPage />

  const [entity, title] = config

  return (
    <CrudTablePage
      key={section}
      entity={entity}
      title={title}
    />
  )
}
