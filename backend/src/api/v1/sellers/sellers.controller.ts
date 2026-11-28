import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { SellersService } from './sellers.service';
import { CreateSellerDto } from './dto/seller.dto';
import { UpdateSellerDto } from './dto/seller.dto';
import { QuerySellersDto } from './dto/seller.dto';
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard';
import { RoleGuard } from '../common/guards/role.guard';
import { Roles } from '../common/decorators/role.decorator';
import { Role } from '../common/enums/role.enum';
import { ParseEntityIdPipe } from '../common/pipes/parse-entity-id.pipe';

@ApiTags('فروشندگان')
@Controller({ path: 'sellers', version: '1' })
export class SellersController {
	constructor(private readonly sellersService: SellersService) {}

	@Post()
	@UseGuards(JwtAccessGuard, RoleGuard)
	@Roles(Role.ADMIN)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'ایجاد پروفایل فروشنده (فقط مدیر)' })
	create(@Body() dto: CreateSellerDto) {
		return this.sellersService.create(dto);
	}

	@Get()
	@ApiOperation({ summary: 'دریافت لیست فروشندگان' })
	findAll(dto: QuerySellersDto) {
		return this.sellersService.findAll(dto);
	}

	@Get(':id')
	@ApiOperation({ summary: 'دریافت فروشنده بر اساس آیدی' })
	findOne(@Param('id', new ParseEntityIdPipe()) id: string) {
		return this.sellersService.findOne(id);
	}

	@Patch(':id')
	@UseGuards(JwtAccessGuard, RoleGuard)
	@Roles(Role.ADMIN)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'به‌روزرسانی فروشنده (فقط مدیر)' })
	update(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Body() dto: UpdateSellerDto,
	) {
		return this.sellersService.update(id, dto);
	}

	@Delete(':id')
	@UseGuards(JwtAccessGuard, RoleGuard)
	@Roles(Role.ADMIN)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'غیرفعال‌سازی فروشنده (فقط مدیر)' })
	deactivate(@Param('id', new ParseEntityIdPipe()) id: string) {
		return this.sellersService.deactivate(id);
	}
}
