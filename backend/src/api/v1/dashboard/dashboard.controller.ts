import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { DashboardService } from './dashboard.service';
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard';
import { RoleGuard } from '../common/guards/role.guard';
import { Roles } from '../common/decorators/role.decorator';
import { Role } from '../common/enums/role.enum';

@ApiTags('داشبورد')
@Controller({ path: 'dashboard', version: '1' })
export class DashboardController {
	constructor(private readonly dashboardService: DashboardService) {}

	@Get('stats')
	@UseGuards(JwtAccessGuard, RoleGuard)
	@Roles(Role.ADMIN)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'آمار داشبورد (فقط مدیر)' })
	getStats() {
		return this.dashboardService.getStats();
	}
}
