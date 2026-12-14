import {
	Body,
	Controller,
	Delete,
	Get,
	Param,
	Patch,
	Post,
	Query,
	UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { SellersService } from './sellers.service';
import { CreateSellerDto } from './dto/seller.dto';
import { UpdateSellerDto } from './dto/seller.dto';
import { QuerySellersDto } from './dto/seller.dto';
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard';
import { AccessControlGuard } from '../common/guards/access-control.guard';
import { RequirePermissions } from '../common/decorators/permissions.decorator';
import { Permission } from '../common/enums/permission.enum';
import { ParseEntityIdPipe } from '../common/pipes/parse-entity-id.pipe';

@ApiTags('فروشندگان')
@Controller({ path: 'sellers', version: '1' })
@UseGuards(JwtAccessGuard, AccessControlGuard)
export class SellersController {
	constructor(private readonly sellersService: SellersService) {}

	@Post()
	@RequirePermissions(Permission.SELLERS_CREATE)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'ایجاد پروفایل فروشنده' })
	create(@Body() dto: CreateSellerDto) {
		return this.sellersService.create(dto);
	}

	@Get()
	@RequirePermissions(Permission.SELLERS_READ)
	@ApiOperation({ summary: 'دریافت لیست فروشندگان' })
	findAll(@Query() dto: QuerySellersDto) {
		return this.sellersService.findAll(dto);
	}

	@Get(':id')
	@RequirePermissions(Permission.SELLERS_READ)
	@ApiOperation({ summary: 'دریافت فروشنده بر اساس آیدی' })
	findOne(@Param('id', new ParseEntityIdPipe()) id: string) {
		return this.sellersService.findOne(id);
	}

	@Patch(':id')
	@RequirePermissions(Permission.SELLERS_UPDATE)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'به‌روزرسانی فروشنده' })
	update(@Param('id', new ParseEntityIdPipe()) id: string, @Body() dto: UpdateSellerDto) {
		return this.sellersService.update(id, dto);
	}

	@Delete(':id')
	@RequirePermissions(Permission.SELLERS_DELETE)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'غیرفعال‌سازی فروشنده' })
	deactivate(@Param('id', new ParseEntityIdPipe()) id: string) {
		return this.sellersService.deactivate(id);
	}
}
