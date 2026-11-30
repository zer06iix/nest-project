import type { AnalyticsOverview, AuditLog, Setting } from './admin-api'

export const DEMO_ANALYTICS: AnalyticsOverview = {
  sellersByStatus: [
    { status: 'pending', count: 12 },
    { status: 'active', count: 96 },
  ],
  applicationsByStatus: [{ status: 'pending', count: 4 }],
  reviewsByStatus: [{ status: 'pending', count: 9 }],
  reviewsByRating: [],
  activeOffers: 412,
  activeContent: 18,
}

export const DEMO_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'd1',
    adminId: 'مدیر سیستم',
    action: 'ایجاد فروشگاه',
    entityType: 'store',
    entityId: null,
    details: null,
    createdAt: '۱۴۰۵/۰۹/۰۹ ۱۰:۲۰',
  },
  {
    id: 'd2',
    adminId: 'مدیر سیستم',
    action: 'تأیید درخواست فروشنده',
    entityType: 'seller',
    entityId: null,
    details: null,
    createdAt: '۱۴۰۵/۰۹/۰۸ ۱۶:۴۵',
  },
]

export const DEMO_SETTINGS: Setting[] = [
  {
    id: 's1',
    key: 'platform_name',
    value: 'روک‌تین',
    valueType: 'string',
    description: null,
    isActive: true,
    createdAt: '',
    updatedAt: '',
  },
]
