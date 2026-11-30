export enum Permission {
    // User Management
    USERS_READ = 'users:read',
    USERS_CREATE = 'users:create',
    USERS_UPDATE = 'users:update',
    USERS_DELETE = 'users:delete',
    USERS_ASSIGN_ADMIN = 'users:assign_admin',
    USERS_REMOVE_ADMIN = 'users:remove_admin',
    USERS_MANAGE_ROLES = 'users:manage_roles',
    USERS_VIEW_OWN = 'users:view_own',
    USERS_UPDATE_OWN = 'users:update_own',

    // Admin Management
    ADMINS_MANAGE = 'admins:manage',
    ADMINS_READ = 'admins:read',
    ADMINS_CREATE = 'admins:create',
    ADMINS_UPDATE = 'admins:update',
    ADMINS_DELETE = 'admins:delete',

    // Product Management
    PRODUCTS_READ = 'products:read',
    PRODUCTS_CREATE = 'products:create',
    PRODUCTS_UPDATE = 'products:update',
    PRODUCTS_DELETE = 'products:delete',
    PRODUCTS_PUBLISH = 'products:publish',
    PRODUCTS_ARCHIVE = 'products:archive',
    PRODUCTS_MANAGE_VARIANTS = 'products:manage_variants',
    PRODUCTS_MANAGE_IMAGES = 'products:manage_images',
    PRODUCTS_MANAGE_ATTRIBUTES = 'products:manage_attributes',
    PRODUCTS_MANAGE_IDENTIFIERS = 'products:manage_identifiers',

    // Category Management
    CATEGORIES_READ = 'categories:read',
    CATEGORIES_CREATE = 'categories:create',
    CATEGORIES_UPDATE = 'categories:update',
    CATEGORIES_DELETE = 'categories:delete',
    CATEGORIES_MANAGE_ATTRIBUTES = 'categories:manage_attributes',

    // Brand Management
    BRANDS_READ = 'brands:read',
    BRANDS_CREATE = 'brands:create',
    BRANDS_UPDATE = 'brands:update',
    BRANDS_DELETE = 'brands:delete',

    // Store Management
    STORES_READ = 'stores:read',
    STORES_CREATE = 'stores:create',
    STORES_UPDATE = 'stores:update',
    STORES_DELETE = 'stores:delete',
    STORES_MANAGE_LISTINGS = 'stores:manage_listings',
    STORES_MANAGE_PRICES = 'stores:manage_prices',

    // Store Product Management
    STORE_PRODUCTS_READ = 'store_products:read',
    STORE_PRODUCTS_CREATE = 'store_products:create',
    STORE_PRODUCTS_UPDATE = 'store_products:update',
    STORE_PRODUCTS_DELETE = 'store_products:delete',
    STORE_PRODUCTS_MANAGE_PRICES = 'store_products:manage_prices',

    // Attribute Management
    ATTRIBUTES_READ = 'attributes:read',
    ATTRIBUTES_CREATE = 'attributes:create',
    ATTRIBUTES_UPDATE = 'attributes:update',
    ATTRIBUTES_DELETE = 'attributes:delete',
    ATTRIBUTES_MANAGE_OPTIONS = 'attributes:manage_options',

    // Seller Management
    SELLERS_READ = 'sellers:read',
    SELLERS_CREATE = 'sellers:create',
    SELLERS_UPDATE = 'sellers:update',
    SELLERS_DELETE = 'sellers:delete',
    SELLER_APPLICATIONS_READ = 'seller_applications:read',
    SELLER_APPLICATIONS_CREATE = 'seller_applications:create',
    SELLER_APPLICATIONS_UPDATE = 'seller_applications:update',
    SELLER_APPLICATIONS_DELETE = 'seller_applications:delete',
    SELLER_APPLICATIONS_REVIEW = 'seller_applications:review',

    // Offer/Discount Management
    OFFERS_READ = 'offers:read',
    OFFERS_CREATE = 'offers:create',
    OFFERS_UPDATE = 'offers:update',
    OFFERS_DELETE = 'offers:delete',

    // Content Management
    CONTENT_READ = 'content:read',
    CONTENT_CREATE = 'content:create',
    CONTENT_UPDATE = 'content:update',
    CONTENT_DELETE = 'content:delete',

    // Review Management
    REVIEWS_READ = 'reviews:read',
    REVIEWS_CREATE = 'reviews:create',
    REVIEWS_UPDATE = 'reviews:update',
    REVIEWS_DELETE = 'reviews:delete',
    REVIEWS_MODERATE = 'reviews:moderate',

    // Ticket Management
    TICKETS_READ = 'tickets:read',
    TICKETS_CREATE = 'tickets:create',
    TICKETS_UPDATE = 'tickets:update',
    TICKETS_DELETE = 'tickets:delete',
    TICKETS_ASSIGN = 'tickets:assign',
    TICKETS_MANAGE_ALL = 'tickets:manage_all',
    TICKETS_VIEW_OWN = 'tickets:view_own',
    TICKETS_UPDATE_OWN = 'tickets:update_own',

    // Address Management
    ADDRESSES_READ = 'addresses:read',
    ADDRESSES_CREATE = 'addresses:create',
    ADDRESSES_UPDATE = 'addresses:update',
    ADDRESSES_DELETE = 'addresses:delete',
    ADDRESSES_VIEW_OWN = 'addresses:view_own',
    ADDRESSES_MANAGE_OWN = 'addresses:manage_own',

    // Cart Management
    CART_READ = 'cart:read',
    CART_CREATE = 'cart:create',
    CART_UPDATE = 'cart:update',
    CART_DELETE = 'cart:delete',
    CART_MERGE = 'cart:merge',
    CART_CONVERT = 'cart:convert',
    CART_MANAGE_OWN = 'cart:manage_own',

    // Checkout Management
    CHECKOUT_READ = 'checkout:read',
    CHECKOUT_CREATE = 'checkout:create',
    CHECKOUT_PREVIEW = 'checkout:preview',

    // Order Management (future)
    ORDERS_READ = 'orders:read',
    ORDERS_CREATE = 'orders:create',
    ORDERS_UPDATE = 'orders:update',
    ORDERS_DELETE = 'orders:delete',
    ORDERS_VIEW_OWN = 'orders:view_own',
    ORDERS_MANAGE_ALL = 'orders:manage_all',

    // Analytics & Dashboard
    ANALYTICS_READ = 'analytics:read',
    ANALYTICS_OVERVIEW = 'analytics:overview',
    ANALYTICS_SELLERS_GROWTH = 'analytics:sellers_growth',
    ANALYTICS_APPLICATIONS_GROWTH = 'analytics:applications_growth',
    ANALYTICS_REVIEWS_GROWTH = 'analytics:reviews_growth',
    DASHBOARD_STATS = 'dashboard:stats',

    // Audit Logs
    AUDIT_LOGS_READ = 'audit_logs:read',
    AUDIT_LOGS_CREATE = 'audit_logs:create',

    // Settings
    SETTINGS_READ = 'settings:read',
    SETTINGS_CREATE = 'settings:create',
    SETTINGS_UPDATE = 'settings:update',
    SETTINGS_DELETE = 'settings:delete',
}