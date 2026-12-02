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
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard';
import { AccessControlGuard } from '../common/guards/access-control.guard';
import { RequirePermissions } from '../common/decorators/permissions.decorator';
import { Permission } from '../common/enums/permission.enum';
import { ParseEntityIdPipe } from '../common/pipes/parse-entity-id.pipe';
import { StoresService } from './stores.service';
import { CreateStoreDto } from './dto/create-store.dto';
import { UpdateStoreDto } from './dto/update-store.dto';
import { QueryStoresDto } from './dto/query-stores.dto';
import { CreateStoreProductDto } from './dto/create-store-product.dto';
import { UpdateStoreProductDto } from './dto/update-store-product.dto';
import { UpdateStoreProductPriceDto } from './dto/update-store-product-price.dto';
import { QueryPriceHistoryDto } from './dto/query-price-history.dto';
import { QueryStoreProductsDto } from './dto/query-store-products.dto';

@ApiTags('فروشگاه‌ها')
@Controller({ path: 'stores', version: '1' })
@UseGuards(JwtAccessGuard, AccessControlGuard)
export class StoresController {
	constructor(private readonly storesService: StoresService) {}

	@Post()
	@RequirePermissions(Permission.STORES_CREATE)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'ایجاد فروشگاه' })
	create(@Body() dto: CreateStoreDto) {
		return this.storesService.create(dto);
	}

	@Get()
	@ApiOperation({ summary: 'جست‌وجو در فروشگاه‌های فعال' })
	findAll(@Query() query: QueryStoresDto) {
		return this.storesService.findAll(query);
	}

	@Get('admin')
	@RequirePermissions(Permission.STORES_READ)
	@ApiBearerAuth('jwt')
	@ApiOperation({
		summary: 'جست‌وجو در همه فروشگاه‌ها از جمله در انتظار و معلق',
	})
	findAllForAdmin(@Query() query: QueryStoresDto) {
		return this.storesService.findAll(query, true);
	}

	@Get('slug/:slug')
	@ApiOperation({ summary: 'دریافت فروشگاه فعال بر اساس نامک' })
	findBySlug(@Param('slug') slug: string) {
		return this.storesService.findBySlug(slug);
	}

	@Get(':id/products/:storeProductId/price-history')
	@ApiOperation({
		summary: 'دریافت تاریخچه قیمت لیست فروشگاه به‌صورت صفحه‌بندی‌شده',
	})
	priceHistory(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Param('storeProductId', new ParseEntityIdPipe())
		storeProductId: string,
		@Query() query: QueryPriceHistoryDto,
	) {
		return this.storesService.priceHistory(id, storeProductId, query);
	}

	@Get(':id/products/:storeProductId')
	@ApiOperation({ summary: 'دریافت لیست فعال محصول فروشگاه' })
	findListing(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Param('storeProductId', new ParseEntityIdPipe())
		storeProductId: string,
	) {
		return this.storesService.findListing(id, storeProductId);
	}

	@Get(':id/products')
	@ApiOperation({ summary: 'دریافت لیست محصولات فعال فروشگاه' })
	findListings(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Query() query: QueryStoreProductsDto,
	) {
		return this.storesService.findListings(id, query.page, query.limit);
	}

	@Get(':id')
	@ApiOperation({ summary: 'دریافت فروشگاه فعال بر اساس شناسه' })
	findOne(@Param('id', new ParseEntityIdPipe()) id: string) {
		return this.storesService.findOne(id);
	}

	@Patch(':id')
	@RequirePermissions(Permission.STORES_UPDATE)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'به‌روزرسانی اطلاعات و وضعیت فروشگاه' })
	update(@Param('id', new ParseEntityIdPipe()) id: string, @Body() dto: UpdateStoreDto) {
		return this.storesService.update(id, dto);
	}

	@Delete(':id')
	@RequirePermissions(Permission.STORES_DELETE)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'تعلیق فروشگاه' })
	deactivate(@Param('id', new ParseEntityIdPipe()) id: string) {
		return this.storesService.deactivate(id);
	}

	@Post(':id/products')
	@RequirePermissions(Permission.STORES_MANAGE_LISTINGS)
	@ApiBearerAuth('jwt')
	@ApiOperation({
		summary: 'ایجاد لیست فروشگاه و ثبت تاریخچه قیمت اولیه',
	})
	createListing(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Body() dto: CreateStoreProductDto,
	) {
		return this.storesService.createListing(id, dto);
	}

	@Patch(':id/products/:storeProductId')
	@RequirePermissions(Permission.STORES_MANAGE_LISTINGS)
	@ApiBearerAuth('jwt')
	@ApiOperation({
		summary: 'به‌روزرسانی جزئیات لیست؛ قیمت باید از مسیر قیمت تغییر کند',
	})
	updateListing(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Param('storeProductId', new ParseEntityIdPipe())
		storeProductId: string,
		@Body() dto: UpdateStoreProductDto,
	) {
		return this.storesService.updateListing(id, storeProductId, dto);
	}

	@Delete(':id/products/:storeProductId')
	@RequirePermissions(Permission.STORES_MANAGE_LISTINGS)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'غیرفعال‌سازی لیست فروشگاه' })
	deactivateListing(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Param('storeProductId', new ParseEntityIdPipe())
		storeProductId: string,
	) {
		return this.storesService.deactivateListing(id, storeProductId);
	}

	@Patch(':id/products/:storeProductId/price')
	@RequirePermissions(Permission.STORES_MANAGE_PRICES)
	@ApiBearerAuth('jwt')
	@ApiOperation({
		summary: 'به‌روزرسانی قیمت لیست و افزودن به تاریخچه قیمت',
	})
	updatePrice(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Param('storeProductId', new ParseEntityIdPipe())
		storeProductId: string,
		@Body() dto: UpdateStoreProductPriceDto,
	) {
		return this.storesService.updatePrice(id, storeProductId, dto);
	}
}
