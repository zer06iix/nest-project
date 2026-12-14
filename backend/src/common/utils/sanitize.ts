/**
 * HTML sanitization utility to prevent XSS attacks
 * Removes potentially dangerous HTML tags and attributes
 */

// List of allowed HTML tags (empty = strip all HTML)
const ALLOWED_TAGS: string[] = [];

// List of allowed attributes (empty = strip all attributes)
const ALLOWED_ATTRIBUTES: string[] = [];

// Regex to match HTML tags
const HTML_TAG_REGEX = /<\/?[\w\s\/="':;#-.]+>/g;

// Regex to match javascript: URLs
const JAVASCRIPT_URL_REGEX = /javascript\s*:/gi;

// Regex to match event handlers (onclick, onload, etc.)
const EVENT_HANDLER_REGEX = /on\w+\s*=/gi;

/**
 * Sanitize a string by removing HTML tags and dangerous content
 * @param input - The string to sanitize
 * @returns Sanitized string safe for storage and display
 */
export function sanitizeHtml(input: string): string {
	if (typeof input !== 'string') {
		return String(input);
	}

	let sanitized = input;

	// Remove all HTML tags
	sanitized = sanitized.replace(HTML_TAG_REGEX, '');

	// Remove javascript: URLs
	sanitized = sanitized.replace(JAVASCRIPT_URL_REGEX, '');

	// Remove event handlers
	sanitized = sanitized.replace(EVENT_HANDLER_REGEX, '');

	// Trim whitespace
	sanitized = sanitized.trim();

	return sanitized;
}

/**
 * Sanitize a display name - allows basic text but removes HTML/script content
 * @param displayName - The display name to sanitize
 * @returns Sanitized display name
 */
export function sanitizeDisplayName(displayName: string): string {
	if (typeof displayName !== 'string') {
		return String(displayName);
	}

	// Remove HTML tags and dangerous content
	let sanitized = sanitizeHtml(displayName);

	// Limit length as additional safety
	if (sanitized.length > 100) {
		sanitized = sanitized.substring(0, 100);
	}

	return sanitized;
}

/**
 * Sanitize an object's string properties recursively
 * @param obj - The object to sanitize
 * @param fieldsToSanitize - Optional array of field names to sanitize (default: all string fields)
 * @returns Sanitized object
 */
export function sanitizeObject<T extends Record<string, unknown>>(
	obj: T,
	fieldsToSanitize?: string[],
): T {
	const sanitized = { ...obj } as T;

	for (const key of Object.keys(sanitized)) {
		const value = sanitized[key];

		if (typeof value === 'string') {
			// Sanitize all string fields by default, or only specified fields
			if (!fieldsToSanitize || fieldsToSanitize.includes(key)) {
				(sanitized as Record<string, unknown>)[key] = sanitizeHtml(value);
			}
		} else if (value && typeof value === 'object' && !Array.isArray(value)) {
			// Recursively sanitize nested objects
			(sanitized as Record<string, unknown>)[key] = sanitizeObject(
				value as Record<string, unknown>,
				fieldsToSanitize,
			);
		} else if (Array.isArray(value)) {
			// Sanitize array items
			(sanitized as Record<string, unknown>)[key] = value.map((item) =>
				typeof item === 'string' ? sanitizeHtml(item) :
				item && typeof item === 'object' ? sanitizeObject(item as Record<string, unknown>, fieldsToSanitize) :
				item,
			);
		}
	}

	return sanitized;
}
