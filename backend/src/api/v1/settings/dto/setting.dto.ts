import { IsString, IsNotEmpty, IsOptional, IsEnum } from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateSettingDto {
	@ApiProperty({ description: 'کلید تنظیم', example: 'platform_name' })
	@IsString()
	@IsNotEmpty()
	key!: string;

	@ApiProperty({ description: 'مقدار', example: 'روک‌تین' })
	@IsString()
	@IsNotEmpty()
	value!: string;

	@ApiPropertyOptional({ description: 'نوع مقدار', example: 'string' })
	@IsString()
	@IsOptional()
	valueType?: string;

	@ApiPropertyOptional({ description: 'توضیحات', type: String })
	@IsString()
	@IsOptional()
	description?: string;

	@ApiPropertyOptional({ description: 'فعال/غیرفعال', default: true })
	@IsOptional()
	isActive?: boolean;
}

export class UpdateSettingDto {
	@ApiPropertyOptional({ description: 'مقدار' })
	@IsString()
	@IsOptional()
	value?: string;

	@ApiPropertyOptional({ description: 'نوع مقدار' })
	@IsString()
	@IsOptional()
	valueType?: string;

	@ApiPropertyOptional({ description: 'توضیحات' })
	@IsString()
	@IsOptional()
	description?: string;

	@ApiPropertyOptional({ description: 'فعال/غیرفعال' })
	@IsOptional()
	isActive?: boolean;
}

export class QuerySettingsDto {
	@ApiPropertyOptional({ minimum: 1, default: 1 })
	@IsOptional()
	@Transform(({ value }) => Number(value))
	page = 1;

	@ApiPropertyOptional({ minimum: 1, maximum: 100, default: 20 })
	@IsOptional()
	@Transform(({ value }) => Number(value))
	limit = 20;

	@ApiPropertyOptional({ description: 'فعال/غیرفعال' })
	@IsOptional()
	isActive?: boolean;
}
