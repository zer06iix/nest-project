import { IsString, IsOptional, IsEnum, MaxLength } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';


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
