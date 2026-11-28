import { IsString, IsOptional, IsEnum } from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class QueryAuditLogsDto {
	@ApiPropertyOptional({ minimum: 1, default: 1 })
	@IsOptional()
	@Transform(({ value }) => Number(value))
	page = 1;

	@ApiPropertyOptional({ minimum: 1, maximum: 100, default: 20 })
	@IsOptional()
	@Transform(({ value }) => Number(value))
	limit = 20;

	@ApiPropertyOptional({ description: 'آیدی مدیر' })
	@IsString()
	@IsOptional()
	adminId?: string;

	@ApiPropertyOptional({ description: 'عملیات', example: 'create_store' })
	@IsString()
	@IsOptional()
	action?: string;

	@ApiPropertyOptional({ description: 'نوع موجودیت', example: 'store' })
	@IsString()
	@IsOptional()
	entityType?: string;
}
