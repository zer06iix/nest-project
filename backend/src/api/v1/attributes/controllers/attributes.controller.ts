import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AttributesService } from '../services/attributes.service';
import { CreateAttributeDto } from '../dto/create-attribute.dto';
import { UpdateAttributeDto } from '../dto/update-attribute.dto';
import { CreateAttributeOptionDto } from '../dto/create-attribute-option.dto';
import { UpdateAttributeOptionDto } from '../dto/update-attribute-option.dto';
import { JwtAccessGuard } from '../../auth/guards/jwt-access.guard';
import { AccessControlGuard } from '../../common/guards/access-control.guard';
import { RequirePermissions } from '../../common/decorators/permissions.decorator';
import { Permission } from '../../common/enums/permission.enum';
import { ParseEntityIdPipe } from '../../common/pipes/parse-entity-id.pipe';

@ApiTags('ویژگی‌ها')
@Controller({ path: 'attributes', version: '1' })
@UseGuards(JwtAccessGuard, AccessControlGuard)
export class AttributesController {
	constructor(private readonly attributesService: AttributesService) {}

	@Post()
	@RequirePermissions(Permission.ATTRIBUTES_CREATE)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'ایجاد ویژگی' })
	create(@Body() dto: CreateAttributeDto) {
		return this.attributesService.create(dto);
	}

	@Get()
	@RequirePermissions(Permission.ATTRIBUTES_READ)
	@ApiOperation({ summary: 'دریافت ویژگی‌های فعال' })
	findAll() {
		return this.attributesService.findAll();
	}

	@Get(':id/options')
	@RequirePermissions(Permission.ATTRIBUTES_READ)
	@ApiOperation({ summary: 'دریافت گزینه‌های فعال ویژگی' })
	findOptions(@Param('id', new ParseEntityIdPipe()) id: string) {
		return this.attributesService.findOptions(id);
	}

	@Get(':id')
	@RequirePermissions(Permission.ATTRIBUTES_READ)
	@ApiOperation({ summary: 'دریافت ویژگی فعال' })
	findOne(@Param('id', new ParseEntityIdPipe()) id: string) {
		return this.attributesService.findOne(id);
	}

	@Patch(':id')
	@RequirePermissions(Permission.ATTRIBUTES_UPDATE)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'به‌روزرسانی ویژگی' })
	update(@Param('id', new ParseEntityIdPipe()) id: string, @Body() dto: UpdateAttributeDto) {
		return this.attributesService.update(id, dto);
	}

	@Delete(':id')
	@RequirePermissions(Permission.ATTRIBUTES_DELETE)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'غیرفعال‌سازی ویژگی' })
	deactivate(@Param('id', new ParseEntityIdPipe()) id: string) {
		return this.attributesService.deactivate(id);
	}

	@Post(':id/options')
	@RequirePermissions(Permission.ATTRIBUTES_MANAGE_OPTIONS)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'ایجاد گزینه برای ویژگی' })
	createOption(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Body() dto: CreateAttributeOptionDto,
	) {
		return this.attributesService.createOption(id, dto);
	}

	@Patch('options/:optionId')
	@RequirePermissions(Permission.ATTRIBUTES_MANAGE_OPTIONS)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'به‌روزرسانی گزینه ویژگی' })
	updateOption(
		@Param('optionId', new ParseEntityIdPipe()) optionId: string,
		@Body() dto: UpdateAttributeOptionDto,
	) {
		return this.attributesService.updateOption(optionId, dto);
	}

	@Delete('options/:optionId')
	@RequirePermissions(Permission.ATTRIBUTES_MANAGE_OPTIONS)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'غیرفعال‌سازی گزینه ویژگی' })
	deactivateOption(@Param('optionId', new ParseEntityIdPipe()) optionId: string) {
		return this.attributesService.deactivateOption(optionId);
	}
}
