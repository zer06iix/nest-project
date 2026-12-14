import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { CreateCategoryAttributeDto } from '../attributes/dto/create-category-attribute.dto';
import { UpdateCategoryAttributeDto } from '../attributes/dto/update-category-attribute.dto';
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard';
import { AccessControlGuard } from '../common/guards/access-control.guard';
import { RequirePermissions } from '../common/decorators/permissions.decorator';
import { Permission } from '../common/enums/permission.enum';
import { ParseEntityIdPipe } from '../common/pipes/parse-entity-id.pipe';

@ApiTags('دسته‌بندی‌ها')
@Controller({ path: 'categories', version: '1' })
@UseGuards(JwtAccessGuard, AccessControlGuard)
export class CategoriesController {
	constructor(private readonly categoriesService: CategoriesService) {}

	@Post()
	@RequirePermissions(Permission.CATEGORIES_CREATE)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'ایجاد دسته‌بندی' })
	create(@Body() dto: CreateCategoryDto) {
		return this.categoriesService.create(dto);
	}

	@Get()
	@RequirePermissions(Permission.CATEGORIES_READ)
	@ApiOperation({ summary: 'دریافت دسته‌بندی‌های فعال به‌صورت سلسله‌مرتب' })
	findAll() {
		return this.categoriesService.findAll();
	}

	@Get(':slug/attributes')
	@RequirePermissions(Permission.CATEGORIES_READ)
	@ApiOperation({ summary: 'دریافت پیکربندی ویژگی‌های فعال دسته‌بندی' })
	findAttributes(@Param('slug') slug: string) {
		return this.categoriesService.findAttributesBySlug(slug);
	}

	@Get(':slug')
	@RequirePermissions(Permission.CATEGORIES_READ)
	@ApiOperation({ summary: 'دریافت دسته‌بندی فعال بر اساس نامک' })
	findOne(@Param('slug') slug: string) {
		return this.categoriesService.findOneBySlug(slug);
	}

	@Patch(':id')
	@RequirePermissions(Permission.CATEGORIES_UPDATE)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'به‌روزرسانی دسته‌بندی' })
	update(@Param('id', new ParseEntityIdPipe()) id: string, @Body() dto: UpdateCategoryDto) {
		return this.categoriesService.update(id, dto);
	}

	@Delete(':id')
	@RequirePermissions(Permission.CATEGORIES_DELETE)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'غیرفعال‌سازی دسته‌بندی' })
	deactivate(@Param('id', new ParseEntityIdPipe()) id: string) {
		return this.categoriesService.deactivate(id);
	}

	@Post(':id/attributes')
	@RequirePermissions(Permission.CATEGORIES_MANAGE_ATTRIBUTES)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'انتساب ویژگی به دسته‌بندی' })
	addAttribute(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Body() dto: CreateCategoryAttributeDto,
	) {
		return this.categoriesService.addAttribute(id, dto);
	}

	@Patch(':id/attributes/:attributeId')
	@RequirePermissions(Permission.CATEGORIES_MANAGE_ATTRIBUTES)
	@ApiBearerAuth('jwt')
	@ApiOperation({
		summary: 'به‌روزرسانی پیکربندی ویژگی دسته‌بندی',
	})
	updateAttribute(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Param('attributeId', new ParseEntityIdPipe()) attributeId: string,
		@Body() dto: UpdateCategoryAttributeDto,
	) {
		return this.categoriesService.updateAttribute(id, attributeId, dto);
	}

	@Delete(':id/attributes/:attributeId')
	@RequirePermissions(Permission.CATEGORIES_MANAGE_ATTRIBUTES)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'حذف ویژگی از دسته‌بندی' })
	removeAttribute(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Param('attributeId', new ParseEntityIdPipe()) attributeId: string,
	) {
		return this.categoriesService.removeAttribute(id, attributeId);
	}
}
