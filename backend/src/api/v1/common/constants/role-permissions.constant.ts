import { Role } from '../enums/role.enum';
import { Permission } from '../enums/permission.enum';

const ADMIN_PERMISSIONS: Permission[] = [
	Permission.USERS_READ,
	Permission.USERS_CREATE,
	Permission.USERS_UPDATE,
	Permission.USERS_DELETE,
	Permission.USERS_MANAGE_ROLES,
	Permission.USERS_VIEW_OWN,
	Permission.USERS_UPDATE_OWN,

	Permission.ADMINS_READ,
	Permission.ADMINS_CREATE,
	Permission.ADMINS_UPDATE,
	Permission.ADMINS_DELETE,
	Permission.ADMINS_MANAGE,

	Permission.PRODUCTS_READ,
	Permission.PRODUCTS_CREATE,
	Permission.PRODUCTS_UPDATE,
	Permission.PRODUCTS_DELETE,
	Permission.PRODUCTS_PUBLISH,
	Permission.PRODUCTS_ARCHIVE,
	Permission.PRODUCTS_MANAGE_VARIANTS,
	Permission.PRODUCTS_MANAGE_IMAGES,
	Permission.PRODUCTS_MANAGE_ATTRIBUTES,
	Permission.PRODUCTS_MANAGE_IDENTIFIERS,

	Permission.CATEGORIES_READ,
	Permission.CATEGORIES_CREATE,
	Permission.CATEGORIES_UPDATE,
	Permission.CATEGORIES_DELETE,
	Permission.CATEGORIES_MANAGE_ATTRIBUTES,

	Permission.BRANDS_READ,
	Permission.BRANDS_CREATE,
	Permission.BRANDS_UPDATE,
	Permission.BRANDS_DELETE,

	Permission.STORES_READ,
	Permission.STORES_CREATE,
	Permission.STORES_UPDATE,
	Permission.STORES_DELETE,
	Permission.STORES_MANAGE_LISTINGS,
	Permission.STORES_MANAGE_PRICES,

	Permission.STORE_PRODUCTS_READ,
	Permission.STORE_PRODUCTS_CREATE,
	Permission.STORE_PRODUCTS_UPDATE,
	Permission.STORE_PRODUCTS_DELETE,
	Permission.STORE_PRODUCTS_MANAGE_PRICES,

	Permission.ATTRIBUTES_READ,
	Permission.ATTRIBUTES_CREATE,
	Permission.ATTRIBUTES_UPDATE,
	Permission.ATTRIBUTES_DELETE,
	Permission.ATTRIBUTES_MANAGE_OPTIONS,

	Permission.SELLERS_READ,
	Permission.SELLERS_CREATE,
	Permission.SELLERS_UPDATE,
	Permission.SELLERS_DELETE,
	Permission.SELLER_APPLICATIONS_READ,
	Permission.SELLER_APPLICATIONS_CREATE,
	Permission.SELLER_APPLICATIONS_UPDATE,
	Permission.SELLER_APPLICATIONS_DELETE,
	Permission.SELLER_APPLICATIONS_REVIEW,

	Permission.OFFERS_READ,
	Permission.OFFERS_CREATE,
	Permission.OFFERS_UPDATE,
	Permission.OFFERS_DELETE,

	Permission.CONTENT_READ,
	Permission.CONTENT_CREATE,
	Permission.CONTENT_UPDATE,
	Permission.CONTENT_DELETE,

	Permission.REVIEWS_READ,
	Permission.REVIEWS_CREATE,
	Permission.REVIEWS_UPDATE,
	Permission.REVIEWS_DELETE,
	Permission.REVIEWS_MODERATE,

	Permission.TICKETS_READ,
	Permission.TICKETS_CREATE,
	Permission.TICKETS_UPDATE,
	Permission.TICKETS_DELETE,
	Permission.TICKETS_ASSIGN,
	Permission.TICKETS_MANAGE_ALL,
	Permission.TICKETS_VIEW_OWN,
	Permission.TICKETS_UPDATE_OWN,

	Permission.ADDRESSES_READ,
	Permission.ADDRESSES_CREATE,
	Permission.ADDRESSES_UPDATE,
	Permission.ADDRESSES_DELETE,
	Permission.ADDRESSES_VIEW_OWN,
	Permission.ADDRESSES_MANAGE_OWN,

	Permission.CART_READ,
	Permission.CART_CREATE,
	Permission.CART_UPDATE,
	Permission.CART_DELETE,
	Permission.CART_MERGE,
	Permission.CART_CONVERT,
	Permission.CART_MANAGE_OWN,

	Permission.CHECKOUT_READ,
	Permission.CHECKOUT_CREATE,
	Permission.CHECKOUT_PREVIEW,

	Permission.ORDERS_READ,
	Permission.ORDERS_CREATE,
	Permission.ORDERS_UPDATE,
	Permission.ORDERS_DELETE,
	Permission.ORDERS_VIEW_OWN,
	Permission.ORDERS_MANAGE_ALL,

	Permission.ANALYTICS_READ,
	Permission.ANALYTICS_OVERVIEW,
	Permission.ANALYTICS_SELLERS_GROWTH,
	Permission.ANALYTICS_APPLICATIONS_GROWTH,
	Permission.ANALYTICS_REVIEWS_GROWTH,
	Permission.DASHBOARD_STATS,

	Permission.AUDIT_LOGS_READ,
	Permission.AUDIT_LOGS_CREATE,

	Permission.SETTINGS_READ,
	Permission.SETTINGS_CREATE,
	Permission.SETTINGS_UPDATE,
	Permission.SETTINGS_DELETE,
];

export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
	[Role.USER]: [
		Permission.USERS_VIEW_OWN,
		Permission.USERS_UPDATE_OWN,

		Permission.TICKETS_CREATE,
		Permission.TICKETS_VIEW_OWN,
		Permission.TICKETS_UPDATE_OWN,

		Permission.ADDRESSES_VIEW_OWN,
		Permission.ADDRESSES_MANAGE_OWN,

		Permission.CART_MANAGE_OWN,
		Permission.CART_MERGE,
		Permission.CART_CONVERT,

		Permission.SELLER_APPLICATIONS_CREATE,

		Permission.ORDERS_VIEW_OWN,

		Permission.CHECKOUT_PREVIEW,
		Permission.CHECKOUT_CREATE,

		Permission.REVIEWS_CREATE,

	],
	[Role.ADMIN]: ADMIN_PERMISSIONS,

	[Role.OWNER]: [
		...ADMIN_PERMISSIONS,
		Permission.USERS_ASSIGN_ADMIN,
		Permission.USERS_REMOVE_ADMIN,
	],
};
