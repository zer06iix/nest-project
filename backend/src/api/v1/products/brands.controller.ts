import {
	BadRequestException,
	Body,
	Controller,
	Delete,
	Get,
	Param,
	Patch,
	Post,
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
import { BrandsService } from './brands.service';
import { CreateBrandDto } from './dto/create-brand.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';
import { getImageMulterConfig } from '../uploads/uploads.config';
import {
	MultipleUploadResponseDto,
	UploadResponseDto,
	DeleteUploadResponseDto,
} from '../uploads/dto/upload-response.dto';
import { ResponseMessage } from '../common/decorators/response-message.decorator';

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
	@RequirePermissions(Permission.BRANDS_READ)
	@ApiOperation({ summary: 'دریافت فهرست برندهای فعال' })
	findAll() {
		return this.brandsService.findAll();
	}

	@Get(':id')
	@RequirePermissions(Permission.BRANDS_READ)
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

	@Post(':id/upload/images')
	@RequirePermissions(Permission.BRANDS_UPDATE)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'آپلود چندین تصویر برای برند (حداکثر ۵ فایل)' })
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
		return this.brandsService.uploadImages(id, files);
	}

	@Post(':id/upload/image')
	@RequirePermissions(Permission.BRANDS_UPDATE)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'آپلود یک تصویر برای برند' })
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
		return this.brandsService.uploadSingleImage(id, file);
	}

	@Get(':id/images')
	@ApiOperation({ summary: 'دریافت لیست تصاویر آپلود شده برند' })
	@ResponseMessage('لیست تصاویر با موفقیت دریافت شد')
	async getImages(
		@Param('id', new ParseEntityIdPipe()) id: string,
	): Promise<UploadResponseDto[]> {
		return this.brandsService.getBrandImages(id);
	}

	@Delete(':id/upload/images/:uploadId')
	@RequirePermissions(Permission.BRANDS_UPDATE)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'حذف تصویر آپلود شده برند' })
	@ResponseMessage('تصویر با موفقیت حذف شد')
	async deleteUploadedImage(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Param('uploadId', new ParseEntityIdPipe()) uploadId: string,
	): Promise<DeleteUploadResponseDto> {
		return this.brandsService.deleteBrandImage(id, uploadId);
	}

	@Patch(':id/upload/images/:uploadId/primary')
	@RequirePermissions(Permission.BRANDS_UPDATE)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'تنظیم تصویر آپلود شده برند به عنوان اصلی' })
	@ResponseMessage('تصویر اصلی تنظیم شد')
	async setPrimaryUploadedImage(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Param('uploadId', new ParseEntityIdPipe()) uploadId: string,
	): Promise<UploadResponseDto> {
		return this.brandsService.setPrimaryBrandImage(id, uploadId);
	}

	@Patch(':id/upload/images/reorder')
	@RequirePermissions(Permission.BRANDS_UPDATE)
	@ApiBearerAuth('jwt')
	@ApiOperation({ summary: 'مرتب‌سازی تصاویر آپلود شده برند' })
	@ResponseMessage('تصاویر مرتب‌سازی شدند')
	async reorderUploadedImages(
		@Param('id', new ParseEntityIdPipe()) id: string,
		@Body() dto: { images: { uploadId: string; sortOrder: number }[] },
	): Promise<UploadResponseDto[]> {
		return this.brandsService.reorderBrandImages(id, dto.images);
	}
}
