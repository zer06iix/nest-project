import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User } from './entities/user.entity';
import { AccessControlGuard } from '../common/guards/access-control.guard';

@Module({
	imports: [TypeOrmModule.forFeature([User])],
	controllers: [UsersController],
	providers: [UsersService, AccessControlGuard],
	exports: [UsersService, AccessControlGuard],
})
export class UsersModule {}
