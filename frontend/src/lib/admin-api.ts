import { getAuthToken, isDemoSession } from './auth-token'

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000/api/v1'

interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  limit: number
}

interface ApiResponse<T> {
  success: boolean
  statusCode: number
  message: string
  data: T
}

export class DemoModeError extends Error {
  constructor() {
    super('حالت نمایشی: اتصال به سرور فعال نیست')
    this.name = 'DemoModeError'
  }
}

async function request<T>(input: string, init?: RequestInit): Promise<T> {
  if (isDemoSession()) throw new DemoModeError()

  const token = getAuthToken()
  const res = await fetch(input, {
    ...init,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init?.headers ?? {}),
    },
  })

  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as Record<string, unknown>
    const msg = body?.message ?? body?.error ?? res.statusText
    throw new Error(typeof msg === 'string' ? msg : res.statusText)
  }

  return (await res.json()) as T
}

async function getList<T>(path: string, query?: unknown): Promise<PaginatedResponse<T>> {
  const params = new URLSearchParams()
  if (query && typeof query === 'object') {
    for (const [key, value] of Object.entries(query as Record<string, unknown>)) {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, String(value))
      }
    }
  }
  const url = `${API_URL}/${path}${params.toString() ? '?' + params.toString() : ''}`
  const json = await request<ApiResponse<PaginatedResponse<T>>>(url)
  return json.data
}

async function getOne<T>(path: string, id: string): Promise<T> {
  const json = await request<ApiResponse<T>>(`${API_URL}/${path}/${id}`)
  return json.data
}

async function createItem<T, D>(path: string, dto: D): Promise<T> {
  const json = await request<ApiResponse<T>>(`${API_URL}/${path}`, {
    method: 'POST',
    body: JSON.stringify(dto),
  })
  return json.data
}

async function updateItem<T, D>(path: string, id: string, dto: D): Promise<T> {
  const json = await request<ApiResponse<T>>(`${API_URL}/${path}/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(dto),
  })
  return json.data
}

async function deactivateItem(path: string, id: string): Promise<{ id: string }> {
  const json = await request<ApiResponse<{ id: string }>>(`${API_URL}/${path}/${id}`, {
    method: 'DELETE',
  })
  return json.data
}

export interface Seller {
  id: string
  userId: string | null
  businessName: string
  contactPhone: string | null
  status: string
  commissionRate: string
  description: string | null
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface SellerFilters {
  page?: number
  limit?: number
  status?: string
  search?: string
}

export interface Admin {
  id: string
  userId: string | null
  displayName: string
  email: string | null
  role: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface AdminFilters {
  page?: number
  limit?: number
  role?: string
  search?: string
}

export interface SellerApplication {
  id: string
  userId: string | null
  shopName: string
  websiteUrl: string | null
  contactPhone: string | null
  category: string | null
  productCount: string | null
  description: string | null
  status: string
  createdAt: string
  updatedAt: string
}

export interface ApplicationFilters {
  page?: number
  limit?: number
  status?: string
  search?: string
}

export interface Offer {
  id: string
  productId: string
  storeId: string | null
  discountPrice: string
  originalPrice: string | null
  startDate: string | null
  endDate: string | null
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface OfferFilters {
  page?: number
  limit?: number
  productId?: string
  storeId?: string
  isActive?: boolean
}

export interface ContentItem {
  id: string
  contentType: string
  title: string
  body: string | null
  imageUrl: string | null
  targetUrl: string | null
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface ContentFilters {
  page?: number
  limit?: number
  contentType?: string
  isActive?: boolean
}

export interface Review {
  id: string
  productId: string
  userId: string | null
  rating: number
  comment: string | null
  status: string
  createdAt: string
  updatedAt: string
}

export interface ReviewFilters {
  page?: number
  limit?: number
  productId?: string
  status?: string
}

export interface Setting {
  id: string
  key: string
  value: string
  valueType: string
  description: string | null
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface SettingFilters {
  page?: number
  limit?: number
  isActive?: boolean
}

export interface AuditLog {
  id: string
  adminId: string | null
  action: string
  entityType: string
  entityId: string | null
  details: string | null
  createdAt: string
}

export interface AuditLogFilters {
  page?: number
  limit?: number
  adminId?: string
  action?: string
  entityType?: string
}

export interface DashboardStats {
  sellers: number
  activeSellers: number
  pendingSellerApplications: number
  offers: number
  activeOffers: number
  contentItems: number
  reviews: number
  pendingReviews: number
  admins: number
  settings: number
}

export interface AnalyticsOverview {
  sellersByStatus: Array<{ status: string; count: number }>
  applicationsByStatus: Array<{ status: string; count: number }>
  reviewsByStatus: Array<{ status: string; count: number }>
  reviewsByRating: Array<{ rating: number; count: number }>
  activeOffers: number
  activeContent: number
}
export function fetchSellers(filters?: SellerFilters) {
  return getList<Seller>('sellers', filters)
}

export function fetchSeller(id: string) {
  return getOne<Seller>('sellers', id)
}

export function createSeller(dto: {
  userId: string
  businessName: string
  contactPhone?: string
  status?: string
  commissionRate?: string
  description?: string
}) {
  return createItem<Seller, typeof dto>('sellers', dto)
}

export function updateSeller(
  id: string,
  dto: Partial<{
    businessName: string
    contactPhone: string
    status: string
    commissionRate: string
    description: string
    isActive: boolean
  }>
) {
  return updateItem<Seller, typeof dto>('sellers', id, dto)
}

export function deactivateSeller(id: string) {
  return deactivateItem('sellers', id)
}
export function fetchAdmins(filters?: AdminFilters) {
  return getList<Admin>('admins', filters)
}

export function fetchAdmin(id: string) {
  return getOne<Admin>('admins', id)
}

export function createAdmin(dto: {
  userId: string
  displayName: string
  email?: string
  role?: string
  isActive?: boolean
}) {
  return createItem<Admin, typeof dto>('admins', dto)
}

export function updateAdmin(
  id: string,
  dto: Partial<{ displayName: string; email: string; role: string; isActive: boolean }>
) {
  return updateItem<Admin, typeof dto>('admins', id, dto)
}

export function deactivateAdmin(id: string) {
  return deactivateItem('admins', id)
}
export function fetchSellerApplications(filters?: ApplicationFilters) {
  return getList<SellerApplication>('seller-applications', filters)
}

export function fetchSellerApplication(id: string) {
  return getOne<SellerApplication>('seller-applications', id)
}

export function createSellerApplication(dto: {
  userId: string
  shopName: string
  websiteUrl?: string
  contactPhone?: string
  category?: string
  productCount?: string
  description?: string
}) {
  return createItem<SellerApplication, typeof dto>('seller-applications', dto)
}

export function updateSellerApplication(
  id: string,
  dto: Partial<{ status: string; description: string }>
) {
  return updateItem<SellerApplication, typeof dto>('seller-applications', id, dto)
}
export function fetchOffers(filters?: OfferFilters) {
  return getList<Offer>('offers', filters)
}

export function fetchOffer(id: string) {
  return getOne<Offer>('offers', id)
}

export function createOffer(dto: {
  productId: string
  storeId?: string
  discountPrice: string
  originalPrice?: string
  startDate?: string
  endDate?: string
  isActive?: boolean
}) {
  return createItem<Offer, typeof dto>('offers', dto)
}

export function updateOffer(
  id: string,
  dto: Partial<{
    productId: string
    storeId: string
    discountPrice: string
    originalPrice: string
    startDate: string
    endDate: string
    isActive: boolean
  }>
) {
  return updateItem<Offer, typeof dto>('offers', id, dto)
}

export function deactivateOffer(id: string) {
  return deactivateItem('offers', id)
}
export function fetchContent(filters?: ContentFilters) {
  return getList<ContentItem>('content', filters)
}

export function fetchContentItem(id: string) {
  return getOne<ContentItem>('content', id)
}

export function createContent(dto: {
  contentType: string
  title: string
  body?: string
  imageUrl?: string
  targetUrl?: string
  isActive?: boolean
}) {
  return createItem<ContentItem, typeof dto>('content', dto)
}

export function updateContent(
  id: string,
  dto: Partial<{
    contentType: string
    title: string
    body: string
    imageUrl: string
    targetUrl: string
    isActive: boolean
  }>
) {
  return updateItem<ContentItem, typeof dto>('content', id, dto)
}

export function deactivateContent(id: string) {
  return deactivateItem('content', id)
}
export function fetchReviews(filters?: ReviewFilters) {
  return getList<Review>('reviews', filters)
}

export function fetchReview(id: string) {
  return getOne<Review>('reviews', id)
}

export function createReview(dto: {
  productId: string
  userId?: string
  rating: number
  comment?: string
  status?: string
}) {
  return createItem<Review, typeof dto>('reviews', dto)
}

export function updateReview(
  id: string,
  dto: Partial<{
    productId: string
    userId: string
    rating: number
    comment: string
    status: string
  }>
) {
  return updateItem<Review, typeof dto>('reviews', id, dto)
}
export function fetchSettings(filters?: SettingFilters) {
  return getList<Setting>('settings', filters)
}

export function fetchSetting(id: string) {
  return getOne<Setting>('settings', id)
}

export function fetchSettingByKey(key: string) {
  return getOne<Setting>(`settings/key/${key}`, '')
}

export function createSetting(dto: {
  key: string
  value: string
  valueType?: string
  description?: string
  isActive?: boolean
}) {
  return createItem<Setting, typeof dto>('settings', dto)
}

export function updateSetting(
  id: string,
  dto: Partial<{ value: string; valueType: string; description: string; isActive: boolean }>
) {
  return updateItem<Setting, typeof dto>('settings', id, dto)
}

export function deactivateSetting(id: string) {
  return deactivateItem('settings', id)
}
export function fetchAuditLogs(filters?: AuditLogFilters) {
  return getList<AuditLog>('audit-logs', filters)
}

export function fetchAuditLog(id: string) {
  return getOne<AuditLog>('audit-logs', id)
}

export function createAuditLog(dto: {
  adminId?: string | null
  action: string
  entityType: string
  entityId?: string | null
  details?: string | null
}) {
  return createItem<AuditLog, typeof dto>('audit-logs', dto)
}
export function fetchDashboardStats(): Promise<DashboardStats> {
  return request<ApiResponse<DashboardStats>>(`${API_URL}/dashboard/stats`).then(json => json.data)
}
export function fetchAnalyticsOverview(): Promise<AnalyticsOverview> {
  return request<ApiResponse<AnalyticsOverview>>(`${API_URL}/analytics/overview`).then(
    json => json.data
  )
}

export function fetchSellersGrowth() {
  return request(`${API_URL}/analytics/sellers-growth`)
}

export function fetchApplicationsGrowth() {
  return request(`${API_URL}/analytics/applications-growth`)
}

export function fetchReviewsGrowth() {
  return request(`${API_URL}/analytics/reviews-growth`)
}
