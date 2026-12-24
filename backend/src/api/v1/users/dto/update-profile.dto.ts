import { IsString, IsOptional, MaxLength } from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsSanitizedDisplayName } from '../../../../common/validators/sanitize.validator';
import { sanitizeDisplayName } from '../../../../common/utils/sanitize';

export class UpdateProfileDto {
	@ApiPropertyOptional({
		description: 'نام نمایشی',
		example: 'کوروش',
	})
	@IsString({ message: 'نام نمایشی باید یک رشته باشد' })
	@IsOptional()
	@MaxLength(100, { message: 'نام نمایشی باید حداکثر 100 کاراکتر داشته باشد' })
	@IsSanitizedDisplayName({ message: 'نام نمایشی حاوی محتوای غیرمجاز است' })
	@Transform(({ value }: { value: unknown }) => {
		if (typeof value === 'string') return sanitizeDisplayName(value.trim());
		return value;
	})
	displayName?: string;
}
