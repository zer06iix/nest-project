import { IsString, IsOptional, IsEnum, MaxLength } from 'class-validator';
import { Transform } from 'class-transformer';
import {  ApiPropertyOptional } from '@nestjs/swagger';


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