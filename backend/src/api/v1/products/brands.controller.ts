import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard';
import { AccessControlGuard } from '../common/guards/access-control.guard';
import { RequirePermissions } from '../common/decorators/permissions.decorator';
import { Permission } from '../common/enums/permission.enum';
import { ParseEntityIdPipe } from '../common/pipes/parse-entity-id.pipe';
import { BrandsService } from './brands.service';
import { CreateBrandDto } from './dto/create-brand.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';

@ApiTags('برندها')
@Controller({ path: 'brands', version: '1' })
@UseGuards(JwtAccessGuard, AccessControlGuard)
export class BrandsController {
	constructor(private readonly brandsService: BrandsService) {}

	@Post()
	@RequirePermissions(Permission.BRANDS_CREATE)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'ایجاد برند' })
	create(@Body() dto: CreateBrandDto) {
		return this.brandsService.create(dto);
	}

	@Get()
	@ApiOperation({ summary: 'دریافت فهرست برندهای فعال' })
	findAll() {
		return this.brandsService.findAll();
	}

	@Get(':id')
	@ApiOperation({ summary: 'دریافت برند فعال' })
	findOne(@Param('id', new ParseEntityIdPipe()) id: string) {
		return this.brandsService.findOne(id);
	}

	@Patch(':id')
	@RequirePermissions(Permission.BRANDS_UPDATE)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'به‌روزرسانی برند' })
	update(@Param('id', new ParseEntityIdPipe()) id: string, @Body() dto: UpdateBrandDto) {
		return this.brandsService.update(id, dto);
	}

	@Delete(':id')
	@RequirePermissions(Permission.BRANDS_DELETE)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'غیرفعال‌سازی برند' })
	deactivate(@Param('id', new ParseEntityIdPipe()) id: string) {
		return this.brandsService.deactivate(id);
	}
}