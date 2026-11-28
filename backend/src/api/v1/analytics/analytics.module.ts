import { Module } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { AnalyticsController } from './analytics.controller';
import { UsersModule } from '../users/users.module';
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard';
import { RoleGuard } from '../common/guards/role.guard';

@Module({
	imports: [UsersModule],
	controllers: [AnalyticsController],
	providers: [AnalyticsService, JwtAccessGuard, RoleGuard],
})
export class AnalyticsModule {}
