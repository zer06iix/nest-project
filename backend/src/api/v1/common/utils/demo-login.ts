export const DEMO_ADMIN_ID = 'demo-admin-1';

export const DEMO_ADMIN_DISPLAY_NAME = 'مدیر سیستم';

export function isDemoLoginEnabled(): boolean {
	return process.env.NODE_ENV === 'development' && process.env.DEMO_LOGIN_ENABLED === 'true';
}

export function isDemoAdminId(id?: string): boolean {
	return isDemoLoginEnabled() && id === DEMO_ADMIN_ID;
}

function isBlank(value: unknown): boolean {
	if (value === undefined || value === null) return true;
	if (typeof value === 'string') return value.trim() === '';
	return false;
}

export function isEmptyDemoLogin(dto: { phoneNumber?: unknown; password?: unknown }): boolean {
	return isDemoLoginEnabled() && isBlank(dto.phoneNumber) && isBlank(dto.password);
}
