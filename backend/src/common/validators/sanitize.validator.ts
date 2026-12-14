import {
	ValidatorConstraint,
	ValidatorConstraintInterface,
	ValidationArguments,
	registerDecorator,
	ValidationOptions,
} from 'class-validator';
import { sanitizeDisplayName } from '../utils/sanitize';

@ValidatorConstraint({ name: 'SanitizeDisplayName', async: false })
export class SanitizeDisplayNameConstraint implements ValidatorConstraintInterface {
	validate(value: string, _args: ValidationArguments) {
		if (typeof value !== 'string') return true;

		// Check if the value contains any HTML tags or dangerous content
		const sanitized = sanitizeDisplayName(value);

		// If sanitization changed the value, it contained dangerous content
		if (sanitized !== value.trim()) {
			return false;
		}

		return true;
	}

	defaultMessage(_args: ValidationArguments) {
		return 'نام نمایشی حاوی محتوای غیرمجاز است (برچسب‌های HTML یا اسکریپت مجاز نیستند)';
	}
}

export function IsSanitizedDisplayName(validationOptions?: ValidationOptions) {
	return function (object: object, propertyName: string) {
		registerDecorator({
			target: object.constructor,
			propertyName,
			options: validationOptions,
			constraints: [],
			validator: SanitizeDisplayNameConstraint,
		});
	};
}
