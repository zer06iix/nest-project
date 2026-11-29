'use client'

import { useAuth } from '@/lib/auth'
import { AdminFrame } from '@/components/admin/layout'
import { PageLoading } from '@/components/admin/shared/page-loading'
import { AnalyticsPage } from './analytics/analytics-page'
import { AuditLogsPage } from './audit-logs/audit-logs-page'
import { CrudTablePage } from './crud/crud-table-page'
import { DEFAULT_SECTION, ENTITY_SECTIONS } from './crud/entity-sections'
import { FinancialReportPage } from './financial/financial-report-page'
import { OverviewPage } from './overview/overview-page'
import { PriceHistoryPage } from './price-history/price-history-page'
import { SettingsPage } from './settings/settings-page'

export function AdminRouter({ section = 'dashboard' }: { section?: string }) {
  const { user, loading } = useAuth()
  const authorized = user?.role === 'admin'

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
  if (section === 'audit') return <AuditLogsPage />
  if (section === 'price-history') return <PriceHistoryPage />
  if (section === 'financial') return <FinancialReportPage />
  if (section === 'settings') return <SettingsPage />

  const [entity, title] = ENTITY_SECTIONS[section] ?? DEFAULT_SECTION

  return (
    <CrudTablePage
      key={section}
      entity={entity}
      title={title}
    />
  )
}
