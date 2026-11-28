import { Module } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { DashboardController } from './dashboard.controller';
import { UsersModule } from '../users/users.module';
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard';
import { RoleGuard } from '../common/guards/role.guard';

@Module({
	imports: [UsersModule],
	controllers: [DashboardController],
	providers: [DashboardService, JwtAccessGuard, RoleGuard],
})
export class DashboardModule {}
