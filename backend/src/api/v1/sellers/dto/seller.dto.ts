import { IsString, IsNotEmpty, IsOptional, IsEnum, IsDecimal, MaxLength } from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateSellerDto {
	@ApiProperty({ description: 'نام کاربری', example: 'usr_abc123' })
	@IsString()
	@IsNotEmpty()
	userId!: string;

	@ApiProperty({ description: 'نام تجاری', example: 'فروشگاه دیجیتال' })
	@IsString()
	@IsNotEmpty()
	@MaxLength(200)
	businessName!: string;

	@ApiPropertyOptional({ description: 'شماره تماس', example: '09123456789' })
	@IsString()
	@IsOptional()
	contactPhone?: string;

	@ApiPropertyOptional({
		description: 'وضعیت',
		enum: ['pending', 'active', 'suspended', 'rejected'],
		default: 'pending',
	})
	@IsEnum(['pending', 'active', 'suspended', 'rejected'])
	@IsOptional()
	status?: string;

	@ApiPropertyOptional({ description: 'نرخ کمیسیون', example: '5.00' })
	@IsDecimal()
	@IsOptional()
	@Transform(({ value }) => (value === undefined ? undefined : String(value)))
	commissionRate?: string;

	@ApiPropertyOptional({ description: 'توضیحات', type: String })
	@IsString()
	@IsOptional()
	description?: string;
}

export class UpdateSellerDto {
	@ApiPropertyOptional({ description: 'نام تجاری' })
	@IsString()
	@IsOptional()
	@MaxLength(200)
	businessName?: string;

	@ApiPropertyOptional({ description: 'شماره تماس' })
	@IsString()
	@IsOptional()
	contactPhone?: string;

	@ApiPropertyOptional({
		description: 'وضعیت',
		enum: ['pending', 'active', 'suspended', 'rejected'],
	})
	@IsEnum(['pending', 'active', 'suspended', 'rejected'])
	@IsOptional()
	status?: string;

	@ApiPropertyOptional({ description: 'نرخ کمیسیون' })
	@IsDecimal()
	@IsOptional()
	@Transform(({ value }) => (value === undefined ? undefined : String(value)))
	commissionRate?: string;

	@ApiPropertyOptional({ description: 'توضیحات' })
	@IsString()
	@IsOptional()
	description?: string;

	@ApiPropertyOptional({ description: 'فعال/غیرفعال' })
	@IsOptional()
	isActive?: boolean;
}

export class QuerySellersDto {
	@ApiPropertyOptional({ minimum: 1, default: 1 })
	@IsOptional()
	@Transform(({ value }) => Number(value))
	page = 1;

	@ApiPropertyOptional({ minimum: 1, maximum: 100, default: 20 })
	@IsOptional()
	@Transform(({ value }) => Number(value))
	limit = 20;

	@ApiPropertyOptional({ enum: ['pending', 'active', 'suspended', 'rejected'] })
	@IsOptional()
	@IsEnum(['pending', 'active', 'suspended', 'rejected'])
	status?: string;

	@ApiPropertyOptional({ description: 'جستجو' })
	@IsString()
	@IsOptional()
	search?: string;
}
