import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { SellerApplicationsService } from './seller-applications.service';
import { CreateSellerApplicationDto } from './dto/create-seller-application.dto';
import { UpdateSellerApplicationDto } from './dto/update-seller-application.dto';
import { UpdateOwnSellerApplicationDto } from './dto/update-own-seller-application.dto';
import { QuerySellerApplicationsDto } from './dto/query-seller-application.dto'; 
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard';
import { ParseEntityIdPipe } from '../common/pipes/parse-entity-id.pipe';
import { Throttle } from '@nestjs/throttler';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import type { AuthenticatedUser } from '../common/types/authenticated-user';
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
	@ApiOperation({ summary: 'ثبت درخواست فروشندگی' })
	create(
		@Body() dto: CreateSellerApplicationDto,
		@CurrentUser() user: AuthenticatedUser,
	) {
		return this.sellerApplicationsService.create(dto, user.id);
	}

	@Get()
	@RequirePermissions(Permission.SELLER_APPLICATIONS_READ)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'دریافت لیست درخواست‌های فروشنده' })
	findAll(@Query() dto: QuerySellerApplicationsDto) {
		return this.sellerApplicationsService.findAll(dto);
	}
	
	@Get('me')
	@RequirePermissions(Permission.SELLER_APPLICATIONS_CREATE)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'دریافت درخواست فروشنده کاربر جاری' })
	findMine(@CurrentUser() user: AuthenticatedUser) {
		return this.sellerApplicationsService.findByUserId(user.id);
	}

	@Patch('me')
	@RequirePermissions(Permission.SELLER_APPLICATIONS_CREATE)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'ویرایش درخواست فروشندگی در انتظار بررسی' })
	updateMine(
		@Body() dto: UpdateOwnSellerApplicationDto,
		@CurrentUser() user: AuthenticatedUser,
	) {
		return this.sellerApplicationsService.updateMine(user.id, dto);
	}

	@Get(':id')
	@RequirePermissions(Permission.SELLER_APPLICATIONS_READ)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'دریافت درخواست فروشنده بر اساس آیدی' })
	findOne(@Param('id', new ParseEntityIdPipe()) id: string) {
		return this.sellerApplicationsService.findOne(id);
	}
	
	@Patch(':id')
	@RequirePermissions(Permission.SELLER_APPLICATIONS_REVIEW)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'به‌روزرسانی درخواست فروشنده (فقط مدیر)' })
	update(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Body() dto: UpdateSellerApplicationDto,
		@CurrentUser() user: AuthenticatedUser,
	) {
		return this.sellerApplicationsService.update(id, dto, user.id);
	}
}
