import { IsString, IsNotEmpty, IsOptional, IsEnum } from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateContentDto {
	@ApiProperty({ description: 'نوع محتوا', example: 'banner' })
	@IsString()
	@IsNotEmpty()
	contentType!: string;

	@ApiProperty({ description: 'عنوان', example: 'بنر تابستانه' })
	@IsString()
	@IsNotEmpty()
	title!: string;

	@ApiPropertyOptional({ description: 'متن', type: String })
	@IsString()
	@IsOptional()
	body?: string;

	@ApiPropertyOptional({
		description: 'آدرس تصویر',
		example: 'https://cdn.example.com/banner.jpg',
	})
	@IsString()
	@IsOptional()
	imageUrl?: string;

	@ApiPropertyOptional({ description: 'آدرس مقصد', example: 'https://shop.example.com/sale' })
	@IsString()
	@IsOptional()
	targetUrl?: string;

	@ApiPropertyOptional({ description: 'فعال/غیرفعال', default: true })
	@IsOptional()
	isActive?: boolean;
}

export class UpdateContentDto {
	@ApiPropertyOptional({ description: 'نوع محتوا' })
	@IsString()
	@IsOptional()
	contentType?: string;

	@ApiPropertyOptional({ description: 'عنوان' })
	@IsString()
	@IsOptional()
	title?: string;

	@ApiPropertyOptional({ description: 'متن' })
	@IsString()
	@IsOptional()
	body?: string;

	@ApiPropertyOptional({ description: 'آدرس تصویر' })
	@IsString()
	@IsOptional()
	imageUrl?: string;

	@ApiPropertyOptional({ description: 'آدرس مقصد' })
	@IsString()
	@IsOptional()
	targetUrl?: string;

	@ApiPropertyOptional({ description: 'فعال/غیرفعال' })
	@IsOptional()
	isActive?: boolean;
}

export class QueryContentDto {
	@ApiPropertyOptional({ minimum: 1, default: 1 })
	@IsOptional()
	@Transform(({ value }) => Number(value))
	page = 1;

	@ApiPropertyOptional({ minimum: 1, maximum: 100, default: 20 })
	@IsOptional()
	@Transform(({ value }) => Number(value))
	limit = 20;

	@ApiPropertyOptional({ description: 'نوع محتوا' })
	@IsString()
	@IsOptional()
	contentType?: string;

	@ApiPropertyOptional({ description: 'فعال/غیرفعال' })
	@IsOptional()
	isActive?: boolean;
}
