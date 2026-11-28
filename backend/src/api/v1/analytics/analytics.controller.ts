import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AnalyticsService } from './analytics.service';
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard';
import { RoleGuard } from '../common/guards/role.guard';
import { Roles } from '../common/decorators/role.decorator';
import { Role } from '../common/enums/role.enum';

@ApiTags('آنالیز틱س')
@Controller({ path: 'analytics', version: '1' })
export class AnalyticsController {
	constructor(private readonly analyticsService: AnalyticsService) {}

	@Get('overview')
	@UseGuards(JwtAccessGuard, RoleGuard)
	@Roles(Role.ADMIN)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'بیانیة کلی آنالیز틱س (فقط مدیر)' })
	getOverview() {
		return this.analyticsService.getOverview();
	}

	@Get('sellers-growth')
	@UseGuards(JwtAccessGuard, RoleGuard)
	@Roles(Role.ADMIN)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'روند رشد فروشندگان (فقط مدیر)' })
	getSellersGrowth() {
		return this.analyticsService.getSellersGrowth();
	}

	@Get('applications-growth')
	@UseGuards(JwtAccessGuard, RoleGuard)
	@Roles(Role.ADMIN)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'روند رشد درخواست‌ها (فقط مدیر)' })
	getApplicationsGrowth() {
		return this.analyticsService.getApplicationsGrowth();
	}

	@Get('reviews-growth')
	@UseGuards(JwtAccessGuard, RoleGuard)
	@Roles(Role.ADMIN)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'روند رشد نظرات (فقط مدیر)' })
	getReviewsGrowth() {
		return this.analyticsService.getReviewsGrowth();
	}
}
