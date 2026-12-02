import {
	BadRequestException,
	Body,
	Controller,
	Delete,
	Get,
	Param,
	Patch,
	Post,
	Query,
	UploadedFile,
	UploadedFiles,
	UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger';

import { UploadsService } from './uploads.service';
import { getImageMulterConfig } from './uploads.config';
import {
	MultipleUploadResponseDto,
	UploadResponseDto,
	DeleteUploadResponseDto,
	ReorderUploadsDto,
} from './dto/upload-response.dto';
import { ResponseMessage } from 'api/v1/common/decorators/response-message.decorator';

@ApiTags('آپلود تصاویر')
@Controller('uploads')
export class UploadsController {
	constructor(private readonly uploadsService: UploadsService) {}

	@Post('images')
	@ApiOperation({ summary: 'آپلود چندین تصویر (حداکثر ۵ فایل)' })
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
		@UploadedFiles() files: Express.Multer.File[],
		@Query('altText') altText?: string,
		@Query('relatedEntityType') relatedEntityType?: string,
		@Query('relatedEntityId') relatedEntityId?: string,
	): Promise<MultipleUploadResponseDto> {
		if (!files || files.length === 0) {
			throw new BadRequestException('تصاویر الزامی هستند');
		}

		return this.uploadsService.uploadFiles(files, {
			altText,
			relatedEntityType,
			relatedEntityId,
		});
	}

	@Post('image')
	@ApiOperation({ summary: 'آپلود یک تصویر' })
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
	async uploadImage(
		@UploadedFile() file: Express.Multer.File,
		@Query('altText') altText?: string,
		@Query('relatedEntityType') relatedEntityType?: string,
		@Query('relatedEntityId') relatedEntityId?: string,
	): Promise<UploadResponseDto> {
		if (!file) {
			throw new BadRequestException('تصویر الزامی است');
		}

		return this.uploadsService.uploadSingleFile(file, {
			altText,
			relatedEntityType,
			relatedEntityId,
		});
	}

	@Get(':id')
	@ApiOperation({ summary: 'دریافت اطلاعات تصویر با شناسه' })
	@ResponseMessage('اطلاعات تصویر با موفقیت دریافت شد')
	async getUpload(@Param('id') id: string): Promise<UploadResponseDto> {
		return this.uploadsService.findById(id);
	}

	@Get()
	@ApiOperation({ summary: 'دریافت لیست تمام تصاویر' })
	@ResponseMessage('لیست تصاویر با موفقیت دریافت شد')
	async getAllUploads(): Promise<UploadResponseDto[]> {
		return this.uploadsService.findAll();
	}

	@Get('related/:entityType/:entityId')
	@ApiOperation({ summary: 'دریافت تصاویر مرتبط با یک موجودیت' })
	@ResponseMessage('تصاویر مرتبط با موفقیت دریافت شدند')
	async getUploadsByRelatedEntity(
		@Param('entityType') entityType: string,
		@Param('entityId') entityId: string,
	): Promise<UploadResponseDto[]> {
		return this.uploadsService.findByRelatedEntity(entityType, entityId);
	}

	@Delete(':id')
	@ApiOperation({ summary: 'حذف تصویر با شناسه' })
	@ResponseMessage('تصویر با موفقیت حذف شد')
	async deleteUpload(@Param('id') id: string): Promise<DeleteUploadResponseDto> {
		return this.uploadsService.delete(id);
	}

	@Delete('related/:entityType/:entityId')
	@ApiOperation({ summary: 'حذف تمام تصاویر مرتبط با یک موجودیت' })
	@ResponseMessage('تصاویر مرتبط با موفقیت حذف شدند')
	async deleteUploadsByRelatedEntity(
		@Param('entityType') entityType: string,
		@Param('entityId') entityId: string,
	): Promise<DeleteUploadResponseDto> {
		return this.uploadsService.deleteByRelatedEntity(entityType, entityId);
	}

	@Patch(':id/primary')
	@ApiOperation({ summary: 'تنظیم تصویر به عنوان اصلی' })
	@ResponseMessage('تصویر اصلی تنظیم شد')
	async setPrimary(@Param('id') id: string): Promise<UploadResponseDto> {
		return this.uploadsService.setPrimary(id);
	}

	@Patch('reorder')
	@ApiOperation({ summary: 'مرتب‌سازی تصاویر یک موجودیت' })
	@ResponseMessage('تصاویر مرتب‌سازی شدند')
	async reorderUploads(@Body() dto: ReorderUploadsDto): Promise<UploadResponseDto[]> {
		return this.uploadsService.reorder(dto);
	}
}
