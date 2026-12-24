import { API_URL, ApiError, apiRequest } from './http'

type PaginatedResponse<T, TMetadata extends object = {}> = {
  items: T[]
  total: number
  page: number
  limit: number
} & TMetadata

interface ApiResponse<T> {
  success: boolean
  statusCode: number
  message: string
  data: T
}

function request<T>(input: string, init?: RequestInit): Promise<T> {
  return apiRequest<T>(input, init)
}

async function getList<T, TMetadata extends object = {}>(
  path: string,
  query?: unknown
): Promise<PaginatedResponse<T, TMetadata>> {
  const params = new URLSearchParams()
  if (query && typeof query === 'object') {
    for (const [key, value] of Object.entries(query as Record<string, unknown>)) {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, String(value))
      }
    }
  }
  const url = `${API_URL}/${path}${params.toString() ? '?' + params.toString() : ''}`
  const json = await request<ApiResponse<PaginatedResponse<T> | T[]>>(url)
  const data = json.data

  if (Array.isArray(data)) {
    return {
      items: data,
      total: data.length,
      page: Number((query as { page?: number } | undefined)?.page ?? 1),
      limit: Number((query as { limit?: number } | undefined)?.limit ?? data.length),
    } as PaginatedResponse<T, TMetadata>
  }

  if (data && typeof data === 'object' && Array.isArray((data as PaginatedResponse<T>).items)) {
    return data as PaginatedResponse<T, TMetadata>
  }

  return { items: [], total: 0, page: 1, limit: 0 } as PaginatedResponse<T, TMetadata>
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

export interface ApplicationStatusCounts {
  pending: number
  approved: number
  rejected: number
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

export interface User {
  id: string
  phoneNumber: string
  displayName: string
  role: string
  email: string | null
  createdAt: string
  updatedAt: string
}

export interface UserFilters {
  page?: number
  limit?: number
  role?: string
  search?: string
}

export interface Store {
  id: string
  name: string
  slug: string
  description: string | null
  logo: string | null
  website: string | null
  email: string | null
  phone: string | null
  status: string
  createdAt: string
  updatedAt: string
}

export interface StoreFilters {
  page?: number
  limit?: number
  status?: string
  search?: string
}

export interface Product {
  id: string
  name: string
  slug: string
  description: string | null
  categoryId: string
  brandId: string | null
  status: string
  createdAt: string
  updatedAt: string
}

export interface ProductFilters {
  page?: number
  limit?: number
  search?: string
  categoryId?: string
  brandId?: string
  status?: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  imageUrl: string | null
  isActive: boolean
  seoTitle: string | null
  seoDescription: string | null
  parentId: string | null
  createdAt: string
  updatedAt: string
}

export interface CategoryFilters {
  page?: number
  limit?: number
  search?: string
  isActive?: boolean
}

export interface Brand {
  id: string
  name: string
  slug: string
  description: string | null
  logo: string | null
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface BrandFilters {
  page?: number
  limit?: number
  search?: string
  isActive?: boolean
}

export interface Attribute {
  id: string
  name: string
  slug: string
  dataType: string
  unit: string | null
  description: string | null
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface AttributeFilters {
  page?: number
  limit?: number
  search?: string
  isActive?: boolean
}

export interface Ticket {
  id: string
  subject: string
  category: string
  description: string
  status: string
  userId: string
  assignedToId: string | null
  createdAt: string
  updatedAt: string
  closedAt: string | null
}

export interface TicketFilters {
  page?: number
  limit?: number
  status?: string
  search?: string
}

export interface StoreProduct {
  id: string
  storeId: string
  productVariantId: string
  externalProductId: string | null
  externalUrl: string | null
  title: string | null
  description: string | null
  availabilityStatus: string
  stockStatus: string
  stockQuantity: number | null
  status: string
  isActive: boolean
  lastCheckedAt: string | null
  createdAt: string
  updatedAt: string
}

export interface StoreProductFilters {
  page?: number
  limit?: number
  search?: string
  storeId?: string
  productId?: string
  status?: string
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
  return getList<SellerApplication, { statusCounts: ApplicationStatusCounts }>(
    'seller-applications',
    filters
  )
}

export function fetchSellerApplication(id: string) {
  return getOne<SellerApplication>('seller-applications', id)
}

export async function fetchMySellerApplication(): Promise<SellerApplication | null> {
  try {
    const json = await request<ApiResponse<SellerApplication | null>>(
      `${API_URL}/seller-applications/me`
    )
    return json.data ?? null
  } catch (err) {
    if (err instanceof ApiError && (err.status === 404 || err.status === 403)) return null
    throw err
  }
}

export function createSellerApplication(dto: {
  userId?: string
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

export function deactivateSellerApplication(id: string) {
  return deactivateItem('seller-applications', id)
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

export function deactivateReview(id: string) {
  return deactivateItem('reviews', id)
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

export function deactivateAuditLog(id: string) {
  return deactivateItem('audit-logs', id)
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

export function fetchUsers(filters?: UserFilters) {
  return getList<User>('users', filters)
}

export function fetchUser(id: string) {
  return getOne<User>('users', id)
}

export function createUser(dto: {
  phoneNumber: string
  displayName: string
  email?: string
  password?: string
  role?: string
}) {
  return createItem<User, typeof dto>('users', dto)
}

export function updateUser(
  id: string,
  dto: Partial<{ displayName: string; email: string; role: string; phoneNumber: string }>
) {
  return updateItem<User, typeof dto>('users', id, dto)
}

export function deactivateUser(id: string) {
  return deactivateItem('users', id)
}

export function fetchStores(filters?: StoreFilters) {
  return getList<Store>('stores', filters)
}

export function fetchStore(id: string) {
  return getOne<Store>('stores', id)
}

export function fetchStoresAdmin(filters?: StoreFilters) {
  return getList<Store>('stores/admin', filters)
}

export function createStore(dto: {
  name: string
  slug: string
  description?: string
  logo?: string
  website?: string
  email?: string
  phone?: string
  status?: string
}) {
  return createItem<Store, typeof dto>('stores', dto)
}

export function updateStore(
  id: string,
  dto: Partial<{
    name: string
    slug: string
    description: string
    logo: string
    website: string
    email: string
    phone: string
    status: string
  }>
) {
  return updateItem<Store, typeof dto>('stores', id, dto)
}

export function deactivateStore(id: string) {
  return deactivateItem('stores', id)
}

export function fetchProducts(filters?: ProductFilters) {
  return getList<Product>('products/admin', filters)
}

export function fetchProduct(id: string) {
  return getOne<Product>('products/admin', id)
}

export function createProduct(dto: {
  name: string
  slug: string
  description?: string
  categoryId: string
  brandId?: string
  status?: string
}) {
  return createItem<Product, typeof dto>('products', dto)
}

export function updateProduct(
  id: string,
  dto: Partial<{
    name: string
    slug: string
    description: string
    categoryId: string
    brandId: string
    status: string
  }>
) {
  return updateItem<Product, typeof dto>('products', id, dto)
}

export function deactivateProduct(id: string) {
  return deactivateItem('products', id)
}

export function fetchCategories(filters?: CategoryFilters) {
  return getList<Category>('categories', filters)
}

export function fetchCategory(id: string) {
  return getOne<Category>('categories', id)
}

export function createCategory(dto: {
  name: string
  slug: string
  description?: string
  imageUrl?: string
  isActive?: boolean
  seoTitle?: string
  seoDescription?: string
  parentId?: string
}) {
  return createItem<Category, typeof dto>('categories', dto)
}

export function updateCategory(
  id: string,
  dto: Partial<{
    name: string
    slug: string
    description: string
    imageUrl: string
    isActive: boolean
    seoTitle: string
    seoDescription: string
    parentId: string
  }>
) {
  return updateItem<Category, typeof dto>('categories', id, dto)
}

export function deactivateCategory(id: string) {
  return deactivateItem('categories', id)
}

export function fetchBrands(filters?: BrandFilters) {
  return getList<Brand>('brands', filters)
}

export function fetchBrand(id: string) {
  return getOne<Brand>('brands', id)
}

export function createBrand(dto: {
  name: string
  slug: string
  description?: string
  logo?: string
  isActive?: boolean
}) {
  return createItem<Brand, typeof dto>('brands', dto)
}

export function updateBrand(
  id: string,
  dto: Partial<{ name: string; slug: string; description: string; logo: string; isActive: boolean }>
) {
  return updateItem<Brand, typeof dto>('brands', id, dto)
}

export function deactivateBrand(id: string) {
  return deactivateItem('brands', id)
}

export function fetchAttributes(filters?: AttributeFilters) {
  return getList<Attribute>('attributes', filters)
}

export function fetchAttribute(id: string) {
  return getOne<Attribute>('attributes', id)
}

export function createAttribute(dto: {
  name: string
  slug: string
  dataType: string
  unit?: string
  description?: string
  isActive?: boolean
}) {
  return createItem<Attribute, typeof dto>('attributes', dto)
}

export function updateAttribute(
  id: string,
  dto: Partial<{
    name: string
    slug: string
    dataType: string
    unit: string
    description: string
    isActive: boolean
  }>
) {
  return updateItem<Attribute, typeof dto>('attributes', id, dto)
}

export function deactivateAttribute(id: string) {
  return deactivateItem('attributes', id)
}

export function fetchTickets(filters?: TicketFilters) {
  return getList<Ticket>('tickets', filters)
}

export function fetchTicket(id: string) {
  return getOne<Ticket>('tickets', id)
}

export function createTicket(dto: { subject: string; category: string; description: string }) {
  return createItem<Ticket, typeof dto>('tickets', dto)
}

export function updateTicket(
  id: string,
  dto: Partial<{
    subject: string
    category: string
    description: string
    status: string
    assignedToId: string
  }>
) {
  return updateItem<Ticket, typeof dto>('tickets', id, dto)
}

export function fetchStoreProducts(filters?: StoreProductFilters) {
  return getList<StoreProduct>('store-products', filters)
}

export function fetchStoreProduct(id: string) {
  return getOne<StoreProduct>('store-products', id)
}

export function createStoreProduct(dto: {
  storeId: string
  productVariantId: string
  currentPrice: string
  originalPrice?: string
  currency?: string
  externalProductId?: string
  title?: string
  description?: string
  availabilityStatus?: string
  stockStatus?: string
  stockQuantity?: number
  status?: string
  isActive?: boolean
}) {
  return createItem<StoreProduct, typeof dto>('store-products', dto)
}

export function updateStoreProduct(
  id: string,
  dto: Partial<{
    externalUrl: string
    externalProductId: string
    title: string
    description: string
    availabilityStatus: string
    stockStatus: string
    isActive: boolean
    stockQuantity: number
    status: string
  }>
) {
  return updateItem<StoreProduct, typeof dto>('store-products', id, dto)
}

export function deactivateStoreProduct(id: string) {
  return deactivateItem('store-products', id)
}