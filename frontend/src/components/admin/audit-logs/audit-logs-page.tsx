'use client'

import { useEffect, useState } from 'react'
import { AdminFrame } from '@/components/admin/layout'
import { PageHeading } from '@/components/admin/shared/page-heading'
import { PageLoading } from '@/components/admin/shared/page-loading'
import { fetchAuditLogs, type AuditLog } from '@/lib/admin-api'
import { useIsDemo } from '@/lib/auth'
import { DEMO_AUDIT_LOGS } from '@/lib/admin-demo'
import { AuditLogEmptyRow, AuditLogRow } from './audit-log-row'

const PAGE = 1

export function AuditLogsPage() {
  const isDemo = useIsDemo()
  const [logs, setLogs] = useState<AuditLog[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)

    if (isDemo) {
      setLogs(DEMO_AUDIT_LOGS)
      setLoading(false)
      return
    }

    fetchAuditLogs({ page: PAGE, limit: 20 })
      .then(data => setLogs(data.items ?? []))
      .catch(() => setLogs([]))
      .finally(() => setLoading(false))
  }, [isDemo])

  if (loading) return <PageLoading title='گزارش فعالیت مدیران' />

  return (
    <AdminFrame title='گزارش فعالیت مدیران'>
      <PageHeading
        eyebrow='امنیت و شفافیت'
        title='گزارش فعالیت مدیران'
        description='این گزارش فقط خواندنی است و تغییرات حساس را ثبت می‌کند.'
      />

      <div className='rounded-lg border border-input bg-background'>
        <div className='divide-y divide-border'>
          {logs.map(log => (
            <AuditLogRow
              key={log.id}
              log={log}
            />
          ))}
          {logs.length === 0 && <AuditLogEmptyRow />}
        </div>
        <div className='border-t border-border px-4 py-3 text-xs text-muted-foreground'>
          صفحه {PAGE}
        </div>
      </div>
    </AdminFrame>
  )
}
