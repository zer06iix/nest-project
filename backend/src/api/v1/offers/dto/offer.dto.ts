import { IsString, IsNotEmpty, IsOptional, IsDecimal, IsDateString } from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateOfferDto {
	@ApiProperty({ description: 'آیدی محصول', example: 'prd_abc123' })
	@IsString()
	@IsNotEmpty()
	productId!: string;

	@ApiPropertyOptional({ description: 'آیدی فروشگاه', example: 'str_abc123' })
	@IsString()
	@IsOptional()
	storeId?: string;

	@ApiProperty({ description: 'قیمت تخفیف', example: '24500000.000000' })
	@IsDecimal()
	discountPrice!: string;

	@ApiPropertyOptional({ description: 'قیمت اصلی', example: '29000000.000000' })
	@IsDecimal()
	@IsOptional()
	originalPrice?: string;

	@ApiPropertyOptional({ description: 'تاریخ شروع', example: '2026-01-01T00:00:00Z' })
	@IsDateString()
	@IsOptional()
	startDate?: string;

	@ApiPropertyOptional({ description: 'تاریخ پایان', example: '2026-12-31T23:59:59Z' })
	@IsDateString()
	@IsOptional()
	endDate?: string;

	@ApiPropertyOptional({ description: 'فعال/غیرفعال', default: true })
	@IsOptional()
	isActive?: boolean;
}

export class UpdateOfferDto {
	@ApiPropertyOptional({ description: 'آیدی محصول' })
	@IsString()
	@IsOptional()
	productId?: string;

	@ApiPropertyOptional({ description: 'آیدی فروشگاه' })
	@IsString()
	@IsOptional()
	storeId?: string;

	@ApiPropertyOptional({ description: 'قیمت تخفیف' })
	@IsDecimal()
	@IsOptional()
	discountPrice?: string;

	@ApiPropertyOptional({ description: 'قیمت اصلی' })
	@IsDecimal()
	@IsOptional()
	originalPrice?: string;

	@ApiPropertyOptional({ description: 'تاریخ شروع' })
	@IsDateString()
	@IsOptional()
	startDate?: string;

	@ApiPropertyOptional({ description: 'تاریخ پایان' })
	@IsDateString()
	@IsOptional()
	endDate?: string;

	@ApiPropertyOptional({ description: 'فعال/غیرفعال' })
	@IsOptional()
	isActive?: boolean;
}

export class QueryOffersDto {
	@ApiPropertyOptional({ minimum: 1, default: 1 })
	@IsOptional()
	@Transform(({ value }) => Number(value))
	page = 1;

	@ApiPropertyOptional({ minimum: 1, maximum: 100, default: 20 })
	@IsOptional()
	@Transform(({ value }) => Number(value))
	limit = 20;

	@ApiPropertyOptional({ description: 'آیدی محصول' })
	@IsString()
	@IsOptional()
	productId?: string;

	@ApiPropertyOptional({ description: 'آیدی فروشگاه' })
	@IsString()
	@IsOptional()
	storeId?: string;

	@ApiPropertyOptional({ description: 'فعال/غیرفعال' })
	@IsOptional()
	isActive?: boolean;
}
