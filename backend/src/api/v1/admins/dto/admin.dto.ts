import { IsString, IsNotEmpty, IsOptional, IsEnum, IsEmail, MaxLength } from 'class-validator';
import { ADMIN_TITLES } from '@rookteen/shared';
import { Transform } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateAdminDto {
	@ApiProperty({ description: 'آیدی کاربر', example: 'usr_abc123' })
	@IsString()
	@IsNotEmpty()
	userId!: string;

	@ApiProperty({ description: 'نام نمایشی', example: 'مدیر سیستم' })
	@IsString()
	@IsNotEmpty()
	@MaxLength(200)
	displayName!: string;

	@ApiPropertyOptional({ description: 'ایمیل', example: 'admin@example.com' })
	@IsEmail()
	@IsOptional()
	email?: string;

	@ApiPropertyOptional({
		description: 'نقش',
		enum: [...ADMIN_TITLES],
		default: 'admin',
	})
	@IsEnum([...ADMIN_TITLES])
	@IsOptional()
	role?: string;

	@ApiPropertyOptional({ description: 'فعال/غیرفعال', default: true })
	@IsOptional()
	isActive?: boolean;
}

export class UpdateAdminDto {
	@ApiPropertyOptional({ description: 'نام نمایشی' })
	@IsString()
	@IsOptional()
	@MaxLength(200)
	displayName?: string;

	@ApiPropertyOptional({ description: 'ایمیل' })
	@IsEmail()
	@IsOptional()
	email?: string;

	@ApiPropertyOptional({
		description: 'نقش',
		enum: [...ADMIN_TITLES],
	})
	@IsEnum([...ADMIN_TITLES])
	@IsOptional()
	role?: string;

	@ApiPropertyOptional({ description: 'فعال/غیرفعال' })
	@IsOptional()
	isActive?: boolean;
}

export class QueryAdminsDto {
	@ApiPropertyOptional({ minimum: 1, default: 1 })
	@IsOptional()
	@Transform(({ value }) => Number(value))
	page = 1;

	@ApiPropertyOptional({ minimum: 1, maximum: 100, default: 20 })
	@IsOptional()
	@Transform(({ value }) => Number(value))
	limit = 20;

	@ApiPropertyOptional({
		enum: [...ADMIN_TITLES],
	})
	@IsOptional()
	role?: string;

	@ApiPropertyOptional({ description: 'جستجو' })
	@IsString()
	@IsOptional()
	search?: string;
}
