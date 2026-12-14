import { Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { Body } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard';
import { AccessControlGuard } from '../common/guards/access-control.guard';
import { RequirePermissions } from '../common/decorators/permissions.decorator';
import { Permission } from '../common/enums/permission.enum';
import { ParseEntityIdPipe } from '../common/pipes/parse-entity-id.pipe';
import { StoresService } from './stores.service';
import { CreateStoreProductDto } from './dto/create-store-product.dto';
import { UpdateStoreProductDto } from './dto/update-store-product.dto';
import { QueryStoreProductsDto } from './dto/query-store-products.dto';
import { UpdateStoreProductPriceDto } from './dto/update-store-product-price.dto';
import { QueryPriceHistoryDto } from './dto/query-price-history.dto';

@ApiTags('محصولات فروشگاهی')
@Controller({ path: 'store-products', version: '1' })
@UseGuards(JwtAccessGuard, AccessControlGuard)
export class StoreProductsController {
	constructor(private readonly storesService: StoresService) {}

	@Post()
	@RequirePermissions(Permission.STORE_PRODUCTS_CREATE)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'ایجاد لیست محصول فروشگاه' })
	create(@Body() dto: CreateStoreProductDto) {
		return this.storesService.createListingWithoutStoreParam(dto);
	}

	@Get()
	@RequirePermissions(Permission.STORE_PRODUCTS_READ)
	@ApiOperation({ summary: 'جست‌وجو و فیلتر لیست‌های محصولات فروشگاه' })
	findAll(@Query() query: QueryStoreProductsDto) {
		return this.storesService.findAllListings(query);
	}

	@Get(':id')
	@RequirePermissions(Permission.STORE_PRODUCTS_READ)
	@ApiOperation({ summary: 'دریافت جزئیات لیست محصول فروشگاه' })
	findOne(@Param('id', new ParseEntityIdPipe()) id: string) {
		return this.storesService.findListingById(id);
	}

	@Patch(':id')
	@RequirePermissions(Permission.STORE_PRODUCTS_UPDATE)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'به‌روزرسانی لیست محصول فروشگاه' })
	update(@Param('id', new ParseEntityIdPipe()) id: string, @Body() dto: UpdateStoreProductDto) {
		return this.storesService.updateListingById(id, dto);
	}

	@Delete(':id')
	@RequirePermissions(Permission.STORE_PRODUCTS_DELETE)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'غیرفعال‌سازی لیست محصول فروشگاه' })
	remove(@Param('id', new ParseEntityIdPipe()) id: string) {
		return this.storesService.deactivateListingById(id);
	}

	@Post(':storeProductId/price')
	@RequirePermissions(Permission.STORE_PRODUCTS_MANAGE_PRICES)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'ثبت قیمت اولیه لیست محصول' })
	createPrice(
		@Param('storeProductId', new ParseEntityIdPipe())
		storeProductId: string,
		@Body() dto: UpdateStoreProductPriceDto,
	) {
		return this.storesService.createPrice(storeProductId, dto);
	}

	@Patch(':storeProductId/price')
	@RequirePermissions(Permission.STORE_PRODUCTS_MANAGE_PRICES)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'به‌روزرسانی قیمت فعلی لیست محصول' })
	updatePrice(
		@Param('storeProductId', new ParseEntityIdPipe())
		storeProductId: string,
		@Body() dto: UpdateStoreProductPriceDto,
	) {
		return this.storesService.updatePriceByListingId(storeProductId, dto);
	}

	@Get(':storeProductId/price')
	@RequirePermissions(Permission.STORE_PRODUCTS_READ)
	@ApiOperation({ summary: 'دریافت قیمت فعلی لیست محصول' })
	getPrice(
		@Param('storeProductId', new ParseEntityIdPipe())
		storeProductId: string,
	) {
		return this.storesService.getPrice(storeProductId);
	}

	@Get(':storeProductId/price-history')
	@RequirePermissions(Permission.STORE_PRODUCTS_READ)
	@ApiOperation({ summary: 'دریافت تاریخچه قیمت لیست محصول' })
	getPriceHistory(
		@Param('storeProductId', new ParseEntityIdPipe())
		storeProductId: string,
		@Query() query: QueryPriceHistoryDto,
	) {
		return this.storesService.priceHistoryByListingId(storeProductId, query);
	}
}
