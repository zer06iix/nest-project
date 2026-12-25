'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { AuthGuard } from '@/components/auth-guard'
import { useAuth } from '@/lib/auth'
import { AdminFrame } from '@/components/admin/layout'
import { PageHeading } from '@/components/admin/shared/page-heading'
import { PageLoading } from '@/components/admin/shared/page-loading'
import { AnalyticsPage } from './analytics/analytics-page'
import { AuditLogsPage } from './audit-logs/audit-logs-page'
import { CrudTablePage } from './crud/crud-table-page'
import { ENTITY_SECTIONS } from './crud/entity-sections'
import { FinancialReportPage } from './financial/financial-report-page'
import { OverviewPage } from './overview/overview-page'
import { PriceHistoryPage } from './price-history/price-history-page'
import { SellerApplicationsPage } from './seller-applications/seller-applications-page'
import { SettingsPage } from './settings/settings-page'
import { Role } from '@rookteen/shared'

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

function ForbiddenPage() {
  return (
    <AdminFrame title='دسترسی غیرمجاز'>
      <div className='mx-auto flex max-w-[1500px] flex-col gap-6 px-4 py-6 md:px-8 md:py-8'>
        <PageHeading
          eyebrow='خطای ۴۰۳'
          title='دسترسی غیرمجاز'
          description='شما به این بخش دسترسی ندارید.'
        />
      </div>
    </AdminFrame>
  )
}

function AdminLoginRedirect() {
  const router = useRouter()

  useEffect(() => {
    router.replace('/login')
  }, [router])

  return (
    <PageLoading
      title='بررسی دسترسی'
      message='در حال انتقال...'
    />
  )
}

function AdminSections({ section }: { section: string }) {
  const { user } = useAuth()
  const isDemo = user?.isDemo === true
  const isSupport = user?.role === Role.SUPPORT
  const isCatalogManager = user?.role === Role.CATALOG_MANAGER
  if (isSupport && section !== 'tickets') return <ForbiddenPage />
  if (isCatalogManager && !['products', 'categories', 'brands'].includes(section)) {
    return <ForbiddenPage />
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

  // Seller applications are a review queue, not a CRUD resource.
  if (section === 'seller-applications') {
    return <SellerApplicationsPage />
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

export function AdminRouter({ section = 'dashboard' }: { section?: string }) {
  if (section === 'login') return <AdminLoginRedirect />

  return (
    <AuthGuard
      roles={[Role.ADMIN, Role.SUPPORT, Role.CATALOG_MANAGER]}
      loadingFallback={
        <PageLoading
          title='بررسی دسترسی'
          message='در حال بررسی دسترسی...'
        />
      }
      unauthorizedFallback={<ForbiddenPage />}
    >
      <AdminSections section={section} />
    </AuthGuard>
  )
}
