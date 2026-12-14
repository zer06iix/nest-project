import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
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

@ApiTags('درخواست‌های فروشنده')
@Controller({ path: 'seller-applications', version: '1' })
export class SellerApplicationsController {
	constructor(private readonly sellerApplicationsService: SellerApplicationsService) {}

	@Post()
	@UseGuards(JwtAccessGuard, RoleGuard)
	@Roles(Role.ADMIN)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'ایجاد درخواست فروشنده (فقط مدیر)' })
	create(@Body() dto: CreateSellerApplicationDto) {
		return this.sellerApplicationsService.create(dto);
	}

	@Get()
	@UseGuards(JwtAccessGuard, RoleGuard)
	@Roles(Role.ADMIN)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'دریافت لیست درخواست‌های فروشنده' })
	findAll(@Query() dto: QuerySellerApplicationsDto) {
		return this.sellerApplicationsService.findAll(dto);
	}

	@Get(':id')
	@UseGuards(JwtAccessGuard, RoleGuard)
	@Roles(Role.ADMIN)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'دریافت درخواست فروشنده بر اساس آیدی' })
	findOne(@Param('id', new ParseEntityIdPipe()) id: string) {
		return this.sellerApplicationsService.findOne(id);
	}

	@Patch(':id')
	@UseGuards(JwtAccessGuard, RoleGuard)
	@Roles(Role.ADMIN)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'به‌روزرسانی درخواست فروشنده (فقط مدیر)' })
	update(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Body() dto: UpdateSellerApplicationDto,
	) {
		return this.sellerApplicationsService.update(id, dto);
	}
}
