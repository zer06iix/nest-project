import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose, Type } from 'class-transformer';
import { Role } from '../../common/enums/role.enum';

@Exclude()
export class UserResponseDto {
  @Expose()
  @ApiProperty({ description: 'شناسه کاربر', example: 'xp_ZiJOb' })
  id!: string;

  @Expose()
  @ApiProperty({ description: 'شماره تماس', example: '989960689595' })
  phoneNumber!: string;

  @Expose()
  @ApiProperty({ description: 'نام نمایشی', example: 'abol' })
  displayName!: string;

  @Expose()
  @ApiProperty({ description: 'مقام کاربر', enum: Role, example: Role.USER })
  role!: Role;

  @Expose()
  @ApiProperty({ description: 'تاریخ ایجاد', example: '2026-12-08T22:19:05.371Z' })
  createdAt!: Date;

  @Expose()
  @ApiProperty({ description: 'تاریخ بروزرسانی', example: '2026-12-08T22:19:17.455Z' })
  updatedAt!: Date;
}
