import { Body, Controller, Get, Param, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { SellerApplicationsService } from './seller-applications.service';
import { CreateSellerApplicationDto } from './dto/seller-application.dto';
import { UpdateSellerApplicationDto } from './dto/seller-application.dto';
import { QuerySellerApplicationsDto } from './dto/seller-application.dto';
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard';
import { RoleGuard } from '../common/guards/role.guard';
import { Roles } from '../common/decorators/role.decorator';
import { Role } from '../common/enums/role.enum';
import { ParseEntityIdPipe } from '../common/pipes/parse-entity-id.pipe';
import { Throttle } from '@nestjs/throttler';
import { type Request } from 'express';
import { AccessControlGuard } from '../common/guards/access-control.guard';
import { RequirePermissions } from '../common/decorators/permissions.decorator';
import { Permission } from '../common/enums/permission.enum';

@ApiTags('درخواست‌های فروشنده')
@UseGuards(JwtAccessGuard, AccessControlGuard)
@Throttle({
	short: {
		limit: 10,
	}
})
@Controller({ path: 'seller-applications', version: '1' })
export class SellerApplicationsController {
	constructor(private readonly sellerApplicationsService: SellerApplicationsService) {}

	@Post()
	@RequirePermissions(Permission.SELLER_APPLICATIONS_CREATE)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'ایجاد درخواست فروشنده (فقط مدیر)' })
	create(
		@Body() dto: CreateSellerApplicationDto,
		@Req() req: Request
	) {
		const user = req.user as { id: string }
		return this.sellerApplicationsService.create(dto, user.id);
	}

	@Get()
	@RequirePermissions(Permission.SELLER_APPLICATIONS_READ)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'دریافت لیست درخواست‌های فروشنده' })
	findAll(@Query() dto: QuerySellerApplicationsDto) {
		return this.sellerApplicationsService.findAll(dto);
	}
	
	@Get(':id')
	@RequirePermissions(Permission.SELLER_APPLICATIONS_READ)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'دریافت درخواست فروشنده بر اساس آیدی' })
	findOne(@Param('id', new ParseEntityIdPipe()) id: string) {
		return this.sellerApplicationsService.findOne(id);
	}
	
	@Patch(':id')
	@RequirePermissions(Permission.SELLER_APPLICATIONS_UPDATE)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'به‌روزرسانی درخواست فروشنده (فقط مدیر)' })
	update(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Body() dto: UpdateSellerApplicationDto,
	) {
		return this.sellerApplicationsService.update(id, dto);
	}
}
