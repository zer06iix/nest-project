import {
	BadRequestException,
	Body,
	Controller,
	Delete,
	Get,
	Param,
	Patch,
	Post,
	Put,
	Query,
	UploadedFile,
	UploadedFiles,
	UseGuards,
	UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard';
import { AccessControlGuard } from '../common/guards/access-control.guard';
import { RequirePermissions } from '../common/decorators/permissions.decorator';
import { Permission } from '../common/enums/permission.enum';
import { ParseEntityIdPipe } from '../common/pipes/parse-entity-id.pipe';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { QueryProductsDto } from './dto/query-products.dto';
import { CreateProductVariantDto } from './dto/create-product-variant.dto';
import { UpdateProductVariantDto } from './dto/update-product-variant.dto';
import { CreateProductImageDto } from './dto/create-product-image.dto';
import { ReorderProductImagesDto } from './dto/reorder-product-images.dto';
import { CreateProductIdentifierDto } from './dto/create-product-identifier.dto';
import { QueryProductIdentifiersDto } from './dto/query-product-identifiers.dto';
import { SetAttributeValuesDto } from './dto/set-attribute-values.dto';
import { PriceComparisonQueryDto } from '../stores/dto/price-comparison-query.dto';
import { getImageMulterConfig } from '../uploads/uploads.config';
import {
	MultipleUploadResponseDto,
	UploadResponseDto,
	DeleteUploadResponseDto,
} from '../uploads/dto/upload-response.dto';
import { ResponseMessage } from '../common/decorators/response-message.decorator';

@ApiTags('محصولات')
@Controller({ path: 'products', version: '1' })
@UseGuards(JwtAccessGuard, AccessControlGuard)
export class ProductsController {
	constructor(private readonly productsService: ProductsService) {}

	@Post()
	@RequirePermissions(Permission.PRODUCTS_CREATE)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'ایجاد پیش‌نویس محصول' })
	create(@Body() dto: CreateProductDto) {
		return this.productsService.create(dto);
	}

	@Get()
	@ApiOperation({ summary: 'جست‌وجو و فیلتر محصولات فعال' })
	findAll(@Query() query: QueryProductsDto) {
		return this.productsService.findAll(query);
	}

	@Get('admin')
	@RequirePermissions(Permission.PRODUCTS_READ)
	@ApiBearerAuth('jwt')
	@ApiOperation({
		summary: 'جست‌وجو در همه محصولات شامل پیش‌نویس و آرشیو',
	})
	findAllForAdmin(@Query() query: QueryProductsDto) {
		return this.productsService.findAll(query, true);
	}

	@Get('admin/:id')
	@RequirePermissions(Permission.PRODUCTS_READ)
	@ApiBearerAuth('jwt')
	@ApiOperation({
		summary: 'دریافت هر محصول شامل پیش‌نویس و آرشیو',
	})
	findAdminOne(@Param('id', new ParseEntityIdPipe()) id: string) {
		return this.productsService.findAdminOne(id);
	}

	@Get('slug/:slug')
	@ApiOperation({ summary: 'دریافت محصول فعال بر اساس نامک' })
	findBySlug(@Param('slug') slug: string) {
		return this.productsService.findBySlug(slug);
	}

	@Get(':id/variants/:variantId/stores')
	@ApiOperation({ summary: 'دریافت لیست‌های فعال فروشگاه برای یک نوع محصول' })
	findVariantStores(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Param('variantId', new ParseEntityIdPipe()) variantId: string,
	) {
		return this.productsService.findStoreListings(id, variantId);
	}

	@Get(':id/stores')
	@ApiOperation({ summary: 'دریافت لیست‌های فعال فروشگاه برای یک محصول' })
	findStores(@Param('id', new ParseEntityIdPipe()) id: string) {
		return this.productsService.findStoreListings(id);
	}

	@Get(':id/offers')
	@ApiOperation({
		summary: 'دریافت پیشنهادهای فعال محصول به‌ترتیب کمترین قیمت',
	})
	findOffers(@Param('id', new ParseEntityIdPipe()) id: string) {
		return this.productsService.findStoreListings(id);
	}

	@Get(':id/price-comparison')
	@ApiOperation({
		summary: 'مقایسه پیشنهادهای فعال انواع محصول در فروشگاه‌ها',
	})
	getPriceComparison(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Query() query: PriceComparisonQueryDto,
	) {
		return this.productsService.getPriceComparison(id, query.sort);
	}

	@Get(':id/variants/:variantId')
	@ApiOperation({ summary: 'دریافت نوع محصول' })
	findVariant(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Param('variantId', new ParseEntityIdPipe()) variantId: string,
	) {
		return this.productsService.findVariant(id, variantId);
	}

	@Get(':id/variants')
	@ApiOperation({ summary: 'دریافت انواع فعال محصول' })
	findVariants(@Param('id', new ParseEntityIdPipe()) id: string) {
		return this.productsService.findVariants(id);
	}

	@Get(':id/attributes')
	@ApiOperation({ summary: 'دریافت مقادیر ویژگی‌های محصول' })
	getAttributes(@Param('id', new ParseEntityIdPipe()) id: string) {
		return this.productsService.getProductAttributes(id);
	}

	@Get(':id/identifiers')
	@ApiOperation({ summary: 'دریافت شناسه‌های محصول' })
	findIdentifiers(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Query() query: QueryProductIdentifiersDto,
	) {
		return this.productsService.findIdentifiers(id, query);
	}

	@Get(':id')
	@ApiOperation({ summary: 'دریافت محصول بر اساس شناسه' })
	findOne(@Param('id', new ParseEntityIdPipe()) id: string) {
		return this.productsService.findOne(id);
	}

	@Patch(':id')
	@RequirePermissions(Permission.PRODUCTS_UPDATE)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'به‌روزرسانی یا انتشار محصول' })
	update(@Param('id', new ParseEntityIdPipe()) id: string, @Body() dto: UpdateProductDto) {
		return this.productsService.update(id, dto);
	}

	@Delete(':id')
	@RequirePermissions(Permission.PRODUCTS_DELETE)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'آرشیو و حذف نرم محصول' })
	remove(@Param('id', new ParseEntityIdPipe()) id: string) {
		return this.productsService.remove(id);
	}

	@Post(':id/variants')
	@RequirePermissions(Permission.PRODUCTS_MANAGE_VARIANTS)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'افزودن نوع محصول' })
	createVariant(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Body() dto: CreateProductVariantDto,
	) {
		return this.productsService.createVariant(id, dto);
	}

	@Patch(':id/variants/:variantId')
	@RequirePermissions(Permission.PRODUCTS_MANAGE_VARIANTS)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'به‌روزرسانی نوع محصول' })
	updateVariant(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Param('variantId', new ParseEntityIdPipe()) variantId: string,
		@Body() dto: UpdateProductVariantDto,
	) {
		return this.productsService.updateVariant(id, variantId, dto);
	}

	@Delete(':id/variants/:variantId')
	@RequirePermissions(Permission.PRODUCTS_MANAGE_VARIANTS)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'حذف نوع محصول' })
	removeVariant(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Param('variantId', new ParseEntityIdPipe()) variantId: string,
	) {
		return this.productsService.removeVariant(id, variantId);
	}

	@Put(':id/attributes')
	@RequirePermissions(Permission.PRODUCTS_MANAGE_ATTRIBUTES)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'جایگزینی مقادیر ویژگی‌های محصول' })
	replaceAttributes(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Body() dto: SetAttributeValuesDto,
	) {
		return this.productsService.replaceProductAttributes(id, dto.values);
	}

	@Put(':id/variants/:variantId/attributes')
	@RequirePermissions(Permission.PRODUCTS_MANAGE_ATTRIBUTES)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'جایگزینی مقادیر ویژگی‌های نوع محصول' })
	replaceVariantAttributes(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Param('variantId', new ParseEntityIdPipe()) variantId: string,
		@Body() dto: SetAttributeValuesDto,
	) {
		return this.productsService.replaceVariantAttributes(id, variantId, dto.values);
	}

	@Post(':id/images')
	@RequirePermissions(Permission.PRODUCTS_MANAGE_IMAGES)
	@ApiBearerAuth('jwt')
	@ApiOperation({
		summary: 'افزودن نشانی تصویر محصول (بارگذاری از فضای ذخیره خارجی انجام می‌شود)',
	})
	createImage(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Body() dto: CreateProductImageDto,
	) {
		return this.productsService.createImage(id, dto);
	}

	@Post(':id/upload/images')
	@RequirePermissions(Permission.PRODUCTS_MANAGE_IMAGES)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'آپلود چندین تصویر برای محصول (حداکثر ۵ فایل)' })
	@ApiConsumes('multipart/form-data')
	@ApiBody({
		schema: {
			type: 'object',
			properties: {
				images: {
					type: 'array',
					items: { type: 'string', format: 'binary' },
					maxItems: 5,
				},
			},
		},
	})
	@UseInterceptors(FilesInterceptor('images', 5, getImageMulterConfig()))
	@ResponseMessage('تصاویر با موفقیت آپلود شدند')
	async uploadImages(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@UploadedFiles() files: Express.Multer.File[],
	): Promise<MultipleUploadResponseDto> {
		if (!files || files.length === 0) {
			throw new BadRequestException('تصاویر الزامی هستند');
		}
		return this.productsService.uploadImages(id, files);
	}

	@Post(':id/upload/image')
	@RequirePermissions(Permission.PRODUCTS_MANAGE_IMAGES)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'آپلود یک تصویر برای محصول' })
	@ApiConsumes('multipart/form-data')
	@ApiBody({
		schema: {
			type: 'object',
			properties: {
				image: { type: 'string', format: 'binary' },
			},
		},
	})
	@UseInterceptors(FileInterceptor('image', getImageMulterConfig()))
	@ResponseMessage('تصویر با موفقیت آپلود شد')
	async uploadSingleImage(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@UploadedFile() file: Express.Multer.File,
	): Promise<UploadResponseDto> {
		if (!file) {
			throw new BadRequestException('تصویر الزامی است');
		}
		return this.productsService.uploadSingleImage(id, file);
	}

	@Get(':id/images')
	@ApiOperation({ summary: 'دریافت لیست تصاویر آپلود شده محصول' })
	@ResponseMessage('لیست تصاویر با موفقیت دریافت شد')
	async getImages(
		@Param('id', new ParseEntityIdPipe()) id: string,
	): Promise<UploadResponseDto[]> {
		return this.productsService.getProductImages(id);
	}

	@Delete(':id/images/:imageId')
	@RequirePermissions(Permission.PRODUCTS_MANAGE_IMAGES)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'حذف تصویر محصول' })
	removeImage(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Param('imageId', new ParseEntityIdPipe()) imageId: string,
	) {
		return this.productsService.removeImage(id, imageId);
	}

	@Delete(':id/upload/images/:uploadId')
	@RequirePermissions(Permission.PRODUCTS_MANAGE_IMAGES)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'حذف تصویر آپلود شده محصول' })
	@ResponseMessage('تصویر با موفقیت حذف شد')
	async deleteUploadedImage(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Param('uploadId', new ParseEntityIdPipe()) uploadId: string,
	): Promise<DeleteUploadResponseDto> {
		return this.productsService.deleteProductImage(id, uploadId);
	}

	@Patch(':id/images/:imageId/primary')
	@RequirePermissions(Permission.PRODUCTS_MANAGE_IMAGES)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'تنظیم تصویر اصلی محصول' })
	setPrimaryImage(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Param('imageId', new ParseEntityIdPipe()) imageId: string,
	) {
		return this.productsService.setPrimaryImage(id, imageId);
	}

	@Patch(':id/upload/images/:uploadId/primary')
	@RequirePermissions(Permission.PRODUCTS_MANAGE_IMAGES)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'تنظیم تصویر آپلود شده به عنوان اصلی' })
	@ResponseMessage('تصویر اصلی تنظیم شد')
	async setPrimaryUploadedImage(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Param('uploadId', new ParseEntityIdPipe()) uploadId: string,
	): Promise<UploadResponseDto> {
		return this.productsService.setPrimaryProductImage(id, uploadId);
	}

	@Patch(':id/images/reorder')
	@RequirePermissions(Permission.PRODUCTS_MANAGE_IMAGES)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'مرتب‌سازی تصاویر محصول' })
	reorderImages(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Body() dto: ReorderProductImagesDto,
	) {
		return this.productsService.reorderImages(id, dto);
	}

	@Patch(':id/upload/images/reorder')
	@RequirePermissions(Permission.PRODUCTS_MANAGE_IMAGES)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'مرتب‌سازی تصاویر آپلود شده محصول' })
	@ResponseMessage('تصاویر مرتب‌سازی شدند')
	async reorderUploadedImages(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Body() dto: ReorderProductImagesDto,
	): Promise<UploadResponseDto[]> {
		return this.productsService.reorderProductImages(id, dto.images);
	}

	@Post(':id/identifiers')
	@RequirePermissions(Permission.PRODUCTS_MANAGE_IDENTIFIERS)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'افزودن شناسه محصول' })
	createIdentifier(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Body() dto: CreateProductIdentifierDto,
	) {
		return this.productsService.createIdentifier(id, dto);
	}

	@Delete(':id/identifiers/:identifierId')
	@RequirePermissions(Permission.PRODUCTS_MANAGE_IDENTIFIERS)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'حذف شناسه محصول' })
	removeIdentifier(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Param('identifierId', new ParseEntityIdPipe()) identifierId: string,
	) {
		return this.productsService.removeIdentifier(id, identifierId);
	}
}
