import {
  ADMIN_TITLE_LABELS,
  ADMIN_TITLES,
  ROLE_LABELS,
  ROLES,
  parseRole,
  type AdminTitle,
} from '@rookteen/shared'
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
  deactivateSellerApplication,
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
  deactivateReview,
  fetchUsers,
  createUser,
  updateUser,
  deactivateUser,
  fetchStores,
  fetchStoresAdmin,
  createStore,
  updateStore,
  deactivateStore,
  fetchProducts,
  createProduct,
  updateProduct,
  deactivateProduct,
  fetchCategories,
  createCategory,
  updateCategory,
  deactivateCategory,
  fetchBrands,
  createBrand,
  updateBrand,
  deactivateBrand,
  fetchAttributes,
  createAttribute,
  updateAttribute,
  deactivateAttribute,
  fetchTickets,
  createTicket,
  updateTicket,
  fetchStoreProducts,
  createStoreProduct,
  updateStoreProduct,
  deactivateStoreProduct,
  type Seller,
  type Admin,
  type SellerApplication,
  type Offer,
  type ContentItem,
  type Review,
  type User,
  type Store,
  type Product,
  type Category,
  type Brand,
  type Attribute,
  type Ticket,
  type StoreProduct,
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

const STORE_STATUS_OPTIONS = [
  { label: 'در انتظار بررسی', value: 'PENDING' },
  { label: 'فعال', value: 'ACTIVE' },
  { label: 'تعلیق شده', value: 'SUSPENDED' },
]

const PRODUCT_STATUS_OPTIONS = [
  { label: 'پیش‌نویس', value: 'DRAFT' },
  { label: 'فعال', value: 'ACTIVE' },
  { label: 'بایگانی شده', value: 'ARCHIVED' },
]

const BOOLEAN_OPTIONS = [
  { label: 'بله', value: 'true' },
  { label: 'خیر', value: 'false' },
]

export const ENTITY_CONFIGS: Record<string, EntityConfig> = {
  sellers: {
    list: p =>
      fetchSellers({ page: p.page, limit: p.limit, search: p.search, status: p.status }),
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
      status: ADMIN_TITLE_LABELS[item.role as AdminTitle] ?? item.role,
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
        options: ADMIN_TITLES.map(title => ({ label: ADMIN_TITLE_LABELS[title], value: title })),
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
    remove: id => deactivateSellerApplication(id),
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
    remove: id => deactivateReview(id),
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

  users: {
    list: p => fetchUsers({ page: p.page, limit: p.limit, role: p.role || undefined }),
    create: dto =>
      createUser({
        phoneNumber: dto.phoneNumber,
        displayName: dto.displayName,
        email: dto.email,
        role: dto.role,
      }),
    update: (id, dto) => updateUser(id, dto),
    remove: id => deactivateUser(id),
    mapItem: (item: User) => ({
      id: item.id,
      name: item.displayName,
      subtitle: item.phoneNumber ?? 'بدون شماره تماس',
      status: ROLE_LABELS[parseRole(item.role)],
      meta: item.email ?? 'بدون ایمیل',
      value: 'فعال',
    }),
    fields: [
      { key: 'phoneNumber', label: 'شماره موبایل', only: 'add', required: true },
      { key: 'displayName', label: 'نام نمایشی', required: true },
      { key: 'email', label: 'ایمیل' },
      {
        key: 'role',
        label: 'نقش',
        type: 'select',
        options: ROLES.map(role => ({ label: ROLE_LABELS[role], value: role })),
      },
    ],
  },

  shops: {
    list: p => fetchStoresAdmin({ page: p.page, limit: p.limit, search: p.search, status: p.status }),
    create: dto =>
      createStore({
        name: dto.name,
        slug: dto.slug,
        description: dto.description,
        status: dto.status,
      }),
    update: (id, dto) => updateStore(id, dto),
    remove: id => deactivateStore(id),
    mapItem: (item: Store) => ({
      id: item.id,
      name: item.name,
      subtitle: item.phone ?? 'بدون شماره تماس',
      status:
        item.status === 'ACTIVE' ? 'فعال' : item.status === 'PENDING' ? 'در انتظار بررسی' : 'تعلیق شده',
      meta: item.slug,
      value:
        item.status === 'ACTIVE'
          ? 'فعال'
          : item.status === 'PENDING'
            ? 'در انتظار بررسی'
            : 'تعلیق شده',
    }),
    statusOptions: STORE_STATUS_OPTIONS,
    fields: [
      { key: 'name', label: 'نام فروشگاه', only: 'add', required: true },
      { key: 'slug', label: 'نامک', only: 'add', required: true, pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*$', patternMessage: 'نامک فقط می‌تواند شامل حروف کوچک انگلیسی، عدد و خط تیره باشد (مثلاً: my-store).' },
      { key: 'description', label: 'توضیحات', type: 'textarea' },
      { key: 'status', label: 'وضعیت', type: 'select', options: STORE_STATUS_OPTIONS },
    ],
  },

  products: {
    list: p =>
      fetchProducts({
        page: p.page,
        limit: p.limit,
        search: p.search,
        categoryId: p.categoryId,
        brandId: p.brandId,
        status: p.status,
      }),
    create: dto =>
      createProduct({
        name: dto.name,
        slug: dto.slug,
        description: dto.description,
        categoryId: dto.categoryId,
        brandId: dto.brandId,
        status: dto.status,
      }),
    update: (id, dto) => updateProduct(id, dto),
    remove: id => deactivateProduct(id),
    mapItem: (item: Product) => ({
      id: item.id,
      name: item.name,
      subtitle: item.slug,
      status: item.status === 'ACTIVE' ? 'فعال' : 'پیش‌نویس',
      meta: item.categoryId ?? 'بدون دسته‌بندی',
      value: item.brandId ?? 'بدون برند',
    }),
    statusOptions: PRODUCT_STATUS_OPTIONS,
    fields: [
      { key: 'name', label: 'نام محصول', only: 'add', required: true },
      { key: 'slug', label: 'نامک', only: 'add', required: true, pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*$', patternMessage: 'نامک فقط می‌تواند شامل حروف کوچک انگلیسی، عدد و خط تیره باشد (مثلاً: smartphone-x).' },
      { key: 'description', label: 'توضیحات', type: 'textarea' },
      { key: 'categoryId', label: 'شناسه دسته‌بندی', only: 'add', required: true, pattern: '^(?:[A-Za-z0-9_-]{8}|[A-Za-z0-9_-]{21}|[0-9a-fA-F]{8}-(?:[0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12})$', patternMessage: 'شناسه دسته‌بندی معتبر نیست (8 یا 21 کاراکتر الفبایی-عدد یا فرمت UUID).' },
      { key: 'brandId', label: 'شناسه برند', pattern: '^(?:[A-Za-z0-9_-]{8}|[A-Za-z0-9_-]{21}|[0-9a-fA-F]{8}-(?:[0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12})$', patternMessage: 'شناسه برند معتبر نیست (8 یا 21 کاراکتر الفبایی-عدد یا فرمت UUID).' },
      { key: 'status', label: 'وضعیت', type: 'select', options: PRODUCT_STATUS_OPTIONS },
    ],
  },

  categories: {
    list: p => fetchCategories({ page: p.page, limit: p.limit, search: p.search, isActive: p.isActive }),
    create: dto =>
      createCategory({
        name: dto.name,
        slug: dto.slug,
        description: dto.description,
        imageUrl: dto.imageUrl,
        isActive: dto.isActive,
        parentId: dto.parentId,
      }),
    update: (id, dto) => updateCategory(id, dto),
    remove: id => deactivateCategory(id),
    mapItem: (item: Category) => ({
      id: item.id,
      name: item.name,
      subtitle: item.slug,
      status: item.isActive ? 'فعال' : 'غیرفعال',
      meta: item.parentId ?? 'بدون دسته‌های origin',
      value: 'فعال',
    }),
    fields: [
      { key: 'name', label: 'نام دسته‌بندی', only: 'add', required: true },
      { key: 'slug', label: 'نامک', only: 'add', required: true },
      { key: 'description', label: 'توضیحات', type: 'textarea' },
      { key: 'imageUrl', label: 'آدرس تصویر' },
      { key: 'parentId', label: 'دسته‌بندی origins' },
      {
        key: 'isActive',
        label: 'فعال/غیرفعال',
        type: 'select',
        options: BOOLEAN_OPTIONS,
      },
    ],
  },

  brands: {
    list: p => fetchBrands({ page: p.page, limit: p.limit, search: p.search, isActive: p.isActive }),
    create: dto =>
      createBrand({
        name: dto.name,
        slug: dto.slug,
        description: dto.description,
        logo: dto.logo,
        isActive: dto.isActive,
      }),
    update: (id, dto) => updateBrand(id, dto),
    remove: id => deactivateBrand(id),
    mapItem: (item: Brand) => ({
      id: item.id,
      name: item.name,
      subtitle: item.slug,
      status: item.isActive ? 'فعال' : 'غیرفعال',
      meta: item.description ?? 'بدون توضیح',
      value: 'فعال',
    }),
    fields: [
      { key: 'name', label: 'نام برند', only: 'add', required: true },
      { key: 'slug', label: 'نامک', only: 'add', required: true },
      { key: 'description', label: 'توضیحات', type: 'textarea' },
      { key: 'logo', label: 'آدرس لوگو' },
      {
        key: 'isActive',
        label: 'فعال/غیرفعال',
        type: 'select',
        options: BOOLEAN_OPTIONS,
      },
    ],
  },

  attributes: {
    list: p => fetchAttributes({ page: p.page, limit: p.limit, search: p.search, isActive: p.isActive }),
    create: dto =>
      createAttribute({
        name: dto.name,
        slug: dto.slug,
        dataType: dto.dataType,
        unit: dto.unit,
        description: dto.description,
        isActive: dto.isActive,
      }),
    update: (id, dto) => updateAttribute(id, dto),
    remove: id => deactivateAttribute(id),
    mapItem: (item: Attribute) => ({
      id: item.id,
      name: item.name,
      subtitle: item.slug,
      status: item.isActive ? 'فعال' : 'غیرفعال',
      meta: item.dataType,
      value: item.unit ?? 'بدون واحد',
    }),
    fields: [
      { key: 'name', label: 'نام ویژگی', only: 'add', required: true },
      { key: 'slug', label: 'نامک', only: 'add', required: true },
      {
        key: 'dataType',
        label: 'نوع داده',
        type: 'select',
        options: [
          { label: 'متن', value: 'TEXT' },
          { label: 'عدد', value: 'NUMBER' },
          { label: 'بولین', value: 'BOOLEAN' },
          { label: 'گزینه', value: 'OPTION' },
          { label: 'تاریخ', value: 'DATE' },
        ],
      },
      { key: 'unit', label: 'واحد' },
      { key: 'description', label: 'توضیحات', type: 'textarea' },
      {
        key: 'isActive',
        label: 'فعال/غیرفعال',
        type: 'select',
        options: BOOLEAN_OPTIONS,
      },
    ],
  },

  tickets: {
    list: p => fetchTickets({ page: p.page, limit: p.limit, status: p.status, search: p.search }),
    create: dto =>
      createTicket({
        subject: dto.subject,
        category: dto.category,
        description: dto.description,
      }),
    update: (id, dto) => updateTicket(id, dto),
    remove: async () => {},
    mapItem: (item: Ticket) => ({
      id: item.id,
      name: item.subject,
      subtitle: item.category,
      status:
        item.status === 'open' ? 'باز' : item.status === 'resolved' ? 'تایید شده' : 'بسته شده',
      meta: item.userId ?? 'بدون کاربر',
      value: item.assignedToId ?? 'بدون تخصیص',
    }),
    fields: [
      { key: 'subject', label: 'موضوع', only: 'add', required: true },
      { key: 'category', label: 'دسته‌بندی', only: 'add', required: true },
      { key: 'description', label: 'توضیحات', type: 'textarea', required: true },
      { key: 'status', label: 'وضعیت', type: 'select', only: 'edit' },
    ],
  },

  storeProducts: {
    list: p =>
      fetchStoreProducts({
        page: p.page,
        limit: p.limit,
        search: p.search,
        storeId: p.storeId,
        productId: p.productId,
        status: p.status,
      }),
    create: dto =>
      createStoreProduct({
        storeId: dto.storeId,
        productVariantId: dto.productVariantId,
        currentPrice: dto.currentPrice,
        originalPrice: dto.originalPrice,
        currency: dto.currency,
        externalProductId: dto.externalProductId,
        title: dto.title,
        description: dto.description,
        availabilityStatus: dto.availabilityStatus,
        stockStatus: dto.stockStatus,
        stockQuantity: dto.stockQuantity,
        status: dto.status,
        isActive: dto.isActive,
      }),
    update: (id, dto) => updateStoreProduct(id, dto),
    remove: id => deactivateStoreProduct(id),
    mapItem: (item: StoreProduct) => ({
      id: item.id,
      name: item.title ?? item.productVariantId,
      subtitle: item.storeId,
      status: item.isActive ? 'فعال' : 'غیرفعال',
      meta: item.stockStatus ?? 'بدون موجودی',
      value: item.status,
    }),
    fields: [
      { key: 'storeId', label: 'شناسه فروشگاه', only: 'add', required: true },
      { key: 'productVariantId', label: 'شناسه نوع محصول', only: 'add', required: true },
      { key: 'currentPrice', label: 'قیمت فعلی', type: 'number', required: true },
      { key: 'originalPrice', label: 'قیمت اصلی', type: 'number' },
      { key: 'title', label: 'عنوان' },
      { key: 'description', label: 'توضیحات', type: 'textarea' },
      { key: 'status', label: 'وضعیت', type: 'select' },
    ],
  },
}
