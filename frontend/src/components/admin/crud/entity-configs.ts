import {
  fetchSellers,
  createSeller,
  updateSeller,
  deactivateSeller,
  fetchAdmins,
  createAdmin,
  updateAdmin,
  deactivateAdmin,
  fetchSellerApplications,
  createSellerApplication,
  updateSellerApplication,
  fetchOffers,
  createOffer,
  updateOffer,
  deactivateOffer,
  fetchContent,
  createContent,
  updateContent,
  deactivateContent,
  fetchReviews,
  createReview,
  updateReview,
  type Seller,
  type Admin,
  type SellerApplication,
  type Offer,
  type ContentItem,
  type Review,
} from '@/lib/admin-api'
import type { EntityConfig } from './types'

const SELLER_STATUS_OPTIONS = [
  { label: 'در انتظار بررسی', value: 'pending' },
  { label: 'فعال', value: 'active' },
  { label: 'تعلیق شده', value: 'suspended' },
  { label: 'رد شده', value: 'rejected' },
]

const REVIEW_STATUS_OPTIONS = [
  { label: 'در انتظار بررسی', value: 'pending' },
  { label: 'تأیید شده', value: 'approved' },
  { label: 'رد شده', value: 'rejected' },
]

export const ENTITY_CONFIGS: Record<string, EntityConfig> = {
  sellers: {
    list: p => fetchSellers({ page: p.page, limit: p.limit, search: p.search, status: p.status }),
    create: dto =>
      createSeller({
        userId: dto.userId,
        businessName: dto.businessName,
        contactPhone: dto.contactPhone,
        status: dto.status,
      }),
    update: (id, dto) => updateSeller(id, dto),
    remove: id => deactivateSeller(id),
    mapItem: (item: Seller) => ({
      id: item.id,
      name: item.businessName,
      subtitle: item.contactPhone ?? 'بدون شماره تماس',
      status:
        item.status === 'active'
          ? 'فعال'
          : item.status === 'pending'
            ? 'در انتظار بررسی'
            : item.status === 'suspended'
              ? 'تعلیق شده'
              : 'رد شده',
      meta: item.userId ?? 'بدون کاربر',
      value: item.isActive ? 'فعال' : 'غیرفعال',
    }),
    statusOptions: SELLER_STATUS_OPTIONS,
    fields: [
      { key: 'userId', label: 'شناسه کاربر', only: 'add', required: true },
      { key: 'businessName', label: 'نام کسب‌وکار', required: true },
      { key: 'contactPhone', label: 'شماره تماس' },
      { key: 'status', label: 'وضعیت', type: 'select', options: SELLER_STATUS_OPTIONS },
    ],
  },

  admins: {
    list: p => fetchAdmins({ page: p.page, limit: p.limit, search: p.search, role: p.role }),
    create: dto =>
      createAdmin({
        userId: dto.userId,
        displayName: dto.displayName,
        email: dto.email,
        role: dto.role,
      }),
    update: (id, dto) => updateAdmin(id, dto),
    remove: id => deactivateAdmin(id),
    mapItem: (item: Admin) => ({
      id: item.id,
      name: item.displayName,
      subtitle: item.email ?? 'بدون ایمیل',
      status:
        item.role === 'super_admin' ? 'مدیر ارشد' : item.role === 'admin' ? 'مدیر' : item.role,
      meta: item.userId ?? 'بدون کاربر',
      value: item.isActive ? 'فعال' : 'غیرفعال',
    }),
    fields: [
      { key: 'userId', label: 'شناسه کاربر', only: 'add', required: true },
      { key: 'displayName', label: 'نام نمایشی', required: true },
      { key: 'email', label: 'ایمیل' },
      {
        key: 'role',
        label: 'نقش',
        type: 'select',
        options: [
          { label: 'مدیر', value: 'admin' },
          { label: 'مدیر ارشد', value: 'super_admin' },
        ],
      },
    ],
  },

  applications: {
    list: p =>
      fetchSellerApplications({ page: p.page, limit: p.limit, search: p.search, status: p.status }),
    create: dto =>
      createSellerApplication({
        userId: dto.userId,
        shopName: dto.shopName,
        websiteUrl: dto.websiteUrl,
        contactPhone: dto.contactPhone,
        category: dto.category,
        productCount: dto.productCount,
        description: dto.description,
      }),
    update: (id, dto) => updateSellerApplication(id, dto),
    remove: async () => {},
    mapItem: (item: SellerApplication) => ({
      id: item.id,
      name: item.shopName,
      subtitle: item.contactPhone ?? 'بدون شماره تماس',
      status:
        item.status === 'pending'
          ? 'در انتظار بررسی'
          : item.status === 'approved'
            ? 'تأیید شده'
            : 'رد شده',
      meta: item.userId ?? 'بدون کاربر',
      value: item.category ?? 'بدون دسته‌بندی',
    }),
    statusOptions: REVIEW_STATUS_OPTIONS,
    fields: [
      { key: 'userId', label: 'شناسه کاربر', only: 'add', required: true },
      { key: 'shopName', label: 'نام فروشگاه', required: true },
      { key: 'websiteUrl', label: 'آدرس وب‌سایت' },
      { key: 'contactPhone', label: 'شماره تماس' },
      { key: 'category', label: 'دسته‌بندی' },
      { key: 'productCount', label: 'تعداد محصولات', type: 'number' },
      { key: 'description', label: 'توضیحات', type: 'textarea' },
      {
        key: 'status',
        label: 'وضعیت',
        type: 'select',
        only: 'edit',
        options: REVIEW_STATUS_OPTIONS,
      },
    ],
  },

  offers: {
    list: p =>
      fetchOffers({ page: p.page, limit: p.limit, productId: p.search, isActive: p.isActive }),
    create: dto =>
      createOffer({
        productId: dto.productId,
        storeId: dto.storeId,
        discountPrice: dto.discountPrice,
        originalPrice: dto.originalPrice,
      }),
    update: (id, dto) => updateOffer(id, dto),
    remove: id => deactivateOffer(id),
    mapItem: (item: Offer) => ({
      id: item.id,
      name: `محصول ${item.productId}`,
      subtitle: item.storeId ?? 'بدون فروشگاه',
      status: item.isActive ? 'فعال' : 'غیرفعال',
      meta: item.discountPrice,
      value: item.originalPrice ?? 'بدون قیمت اصلی',
    }),
    fields: [
      { key: 'productId', label: 'شناسه محصول', only: 'add', required: true },
      { key: 'storeId', label: 'شناسه فروشگاه', only: 'add', required: true },
      { key: 'discountPrice', label: 'قیمت با تخفیف', required: true },
      { key: 'originalPrice', label: 'قیمت اصلی' },
    ],
  },

  content: {
    list: p =>
      fetchContent({ page: p.page, limit: p.limit, contentType: p.search, isActive: p.isActive }),
    create: dto =>
      createContent({
        contentType: dto.contentType,
        title: dto.title,
        body: dto.body,
        imageUrl: dto.imageUrl,
        targetUrl: dto.targetUrl,
      }),
    update: (id, dto) => updateContent(id, dto),
    remove: id => deactivateContent(id),
    mapItem: (item: ContentItem) => ({
      id: item.id,
      name: item.title,
      subtitle: item.contentType,
      status: item.isActive ? 'فعال' : 'غیرفعال',
      meta: item.imageUrl ?? 'بدون تصویر',
      value: item.targetUrl ?? 'بدون مقصد',
    }),
    fields: [
      { key: 'contentType', label: 'نوع محتوا', required: true },
      { key: 'title', label: 'عنوان', required: true },
      { key: 'body', label: 'متن', type: 'textarea' },
      { key: 'imageUrl', label: 'آدرس تصویر' },
      { key: 'targetUrl', label: 'آدرس مقصد' },
    ],
  },

  reviews: {
    list: p =>
      fetchReviews({ page: p.page, limit: p.limit, productId: p.search, status: p.status }),
    create: dto =>
      createReview({
        productId: dto.productId,
        userId: dto.userId,
        rating: dto.rating,
        comment: dto.comment,
        status: dto.status,
      }),
    update: (id, dto) => updateReview(id, dto),
    remove: async () => {},
    mapItem: (item: Review) => ({
      id: item.id,
      name: `نظر محصول ${item.productId}`,
      subtitle: item.userId ?? 'کاربر ناشناس',
      status:
        item.status === 'pending'
          ? 'در انتظار بررسی'
          : item.status === 'approved'
            ? 'تأیید شده'
            : 'رد شده',
      meta: `${item.rating} ستاره`,
      value: item.comment ?? 'بدون نظر',
    }),
    statusOptions: REVIEW_STATUS_OPTIONS,
    fields: [
      { key: 'productId', label: 'شناسه محصول', only: 'add', required: true },
      { key: 'userId', label: 'شناسه کاربر', only: 'add' },
      { key: 'rating', label: 'امتیاز (۱ تا ۵)', type: 'number', required: true },
      { key: 'comment', label: 'نظر', type: 'textarea' },
      { key: 'status', label: 'وضعیت', type: 'select', options: REVIEW_STATUS_OPTIONS },
    ],
  },
}
