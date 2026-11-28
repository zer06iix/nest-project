import { IsString, IsNotEmpty, IsOptional, IsEnum, IsInt, Min, Max } from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateReviewDto {
	@ApiProperty({ description: 'آیدی محصول', example: 'prd_abc123' })
	@IsString()
	@IsNotEmpty()
	productId!: string;

	@ApiPropertyOptional({ description: 'آیدی کاربر', example: 'usr_abc123' })
	@IsString()
	@IsOptional()
	userId?: string;

	@ApiProperty({ description: 'امتیاز (۱ تا ۵)', example: 5 })
	@IsInt()
	@Min(1)
	@Max(5)
	rating!: number;

	@ApiPropertyOptional({ description: 'نظر', type: String })
	@IsString()
	@IsOptional()
	comment?: string;

	@ApiPropertyOptional({
		description: 'وضعیت',
		enum: ['pending', 'approved', 'rejected'],
		default: 'pending',
	})
	@IsEnum(['pending', 'approved', 'rejected'])
	@IsOptional()
	status?: string;
}

export class UpdateReviewDto {
	@ApiPropertyOptional({ description: 'آیدی محصول' })
	@IsString()
	@IsOptional()
	productId?: string;

	@ApiPropertyOptional({ description: 'آیدی کاربر' })
	@IsString()
	@IsOptional()
	userId?: string;

	@ApiPropertyOptional({ description: 'امتیاز (۱ تا ۵)' })
	@IsInt()
	@Min(1)
	@Max(5)
	@IsOptional()
	rating?: number;

	@ApiPropertyOptional({ description: 'نظر' })
	@IsString()
	@IsOptional()
	comment?: string;

	@ApiPropertyOptional({
		description: 'وضعیت',
		enum: ['pending', 'approved', 'rejected'],
	})
	@IsEnum(['pending', 'approved', 'rejected'])
	@IsOptional()
	status?: string;
}

export class QueryReviewsDto {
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

	@ApiPropertyOptional({ enum: ['pending', 'approved', 'rejected'] })
	@IsOptional()
	@IsEnum(['pending', 'approved', 'rejected'])
	status?: string;
}
