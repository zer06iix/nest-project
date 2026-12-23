import { IsString, IsNotEmpty, IsOptional, IsEnum, MaxLength } from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateSellerApplicationDto {
	// @ApiProperty({ description: 'آیدی کاربر', example: 'usr_abc123' })
	// @IsString()
	// @IsNotEmpty()
	// userId!: string;

	@ApiProperty({ description: 'نام فروشگاه', example: 'فروشگاه دیجیتال' })
	@IsString()
	@IsNotEmpty()
	@MaxLength(200)
	shopName!: string;

	@ApiPropertyOptional({ description: 'آدرس وب‌سایت', example: 'https://shop.example.com' })
	@IsString()
	@IsOptional()
	websiteUrl?: string;

	@ApiPropertyOptional({ description: 'شماره تماس', example: '09123456789' })
	@IsString()
	@IsOptional()
	contactPhone?: string;

	@ApiPropertyOptional({ description: 'دسته‌بندی', example: 'دیجیتال' })
	@IsString()
	@IsOptional()
	category?: string;

	@ApiPropertyOptional({ description: 'تعداد محصولات', example: '۱۰' })
	@IsString()
	@IsOptional()
	productCount?: string;

	@ApiPropertyOptional({ description: 'توضیحات', type: String })
	@IsString()
	@IsOptional()
	description?: string;
}

export class UpdateSellerApplicationDto {
	@ApiPropertyOptional({
		description: 'وضعیت',
		enum: ['pending', 'approved', 'rejected'],
	})
	@IsEnum(['pending', 'approved', 'rejected'])
	@IsOptional()
	status?: string;

	@ApiPropertyOptional({ description: 'توضیحات' })
	@IsString()
	@IsOptional()
	description?: string;
}

export class QuerySellerApplicationsDto {
	@ApiPropertyOptional({ minimum: 1, default: 1 })
	@IsOptional()
	@Transform(({ value }) => Number(value))
	page = 1;

	@ApiPropertyOptional({ minimum: 1, maximum: 100, default: 20 })
	@IsOptional()
	@Transform(({ value }) => Number(value))
	limit = 20;

	@ApiPropertyOptional({ enum: ['pending', 'approved', 'rejected'] })
	@IsOptional()
	@IsEnum(['pending', 'approved', 'rejected'])
	status?: string;

	@ApiPropertyOptional({ description: 'جستجو' })
	@IsString()
	@IsOptional()
	search?: string;
}
