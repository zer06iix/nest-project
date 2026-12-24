import { IsOptional, IsEnum } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Role } from '../../common/enums/role.enum';
import { UpdateProfileDto } from './update-profile.dto';

export class UpdateUserDto extends UpdateProfileDto {
	@ApiPropertyOptional({
		description: 'مقام کاربر',
		enum: Role,
	})
	@IsEnum(Role, {
		message: 'نقش کاربر باید یکی از این مقادیر باشد: (user, admin, owner)',
	})
	@IsOptional()
	role?: Role;
}
