import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SettingsService } from './settings.service';
import { SettingsController } from './settings.controller';
import { Setting } from './entities/setting.entity';
import { UsersModule } from '../users/users.module';
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard';
import { RoleGuard } from '../common/guards/role.guard';

@Module({
	imports: [TypeOrmModule.forFeature([Setting]), UsersModule],
	controllers: [SettingsController],
	providers: [SettingsService, JwtAccessGuard, RoleGuard],
})
export class SettingsModule {}
