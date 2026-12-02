import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { unlink } from 'node:fs/promises';
import { resolve } from 'node:path';
import { Upload } from './entities/upload.entity';
import {
	UploadResponseDto,
	MultipleUploadResponseDto,
	DeleteUploadResponseDto,
	ReorderUploadsDto,
} from './dto/upload-response.dto';

export interface UploadFileData {
	file: Express.Multer.File;
	altText?: string;
	relatedEntityType?: string;
	relatedEntityId?: string;
	isPrimary?: boolean;
	sortOrder?: number;
}

@Injectable()
export class UploadsService {
	constructor(
		@InjectRepository(Upload)
		private readonly uploadRepository: Repository<Upload>,
	) {}

	async uploadFiles(
		files: Express.Multer.File[],
		options?: {
			altText?: string;
			relatedEntityType?: string;
			relatedEntityId?: string;
			isPrimary?: boolean;
			sortOrder?: number;
		},
	): Promise<MultipleUploadResponseDto> {
		if (!files || files.length === 0) {
			throw new BadRequestException('هیچ فایلی ارائه نشده است');
		}

		const uploads: UploadResponseDto[] = [];

		// If this is the first upload for this entity and isPrimary not explicitly set, make first one primary
		const hasExistingPrimary =
			options?.relatedEntityType && options?.relatedEntityId
				? await this.uploadRepository.existsBy({
						relatedEntityType: options.relatedEntityType,
						relatedEntityId: options.relatedEntityId,
						isPrimary: true,
					})
				: false;

		for (let i = 0; i < files.length; i++) {
			const file = files[i];
			const isPrimary = options?.isPrimary ?? (!hasExistingPrimary && i === 0);
			const sortOrder = options?.sortOrder ?? i;

			const upload = await this.saveUploadRecord({
				file,
				altText: options?.altText,
				relatedEntityType: options?.relatedEntityType,
				relatedEntityId: options?.relatedEntityId,
				isPrimary,
				sortOrder,
			});
			uploads.push(this.toResponseDto(upload));
		}

		return {
			uploads,
			message: `${uploads.length} تصویر با موفقیت آپلود شد`,
		};
	}

	async uploadSingleFile(
		file: Express.Multer.File,
		options?: {
			altText?: string;
			relatedEntityType?: string;
			relatedEntityId?: string;
			isPrimary?: boolean;
			sortOrder?: number;
		},
	): Promise<UploadResponseDto> {
		if (!file) {
			throw new BadRequestException('هیچ فایلی ارائه نشده است');
		}

		// Check if there's already a primary for this entity
		const hasExistingPrimary =
			options?.relatedEntityType && options?.relatedEntityId
				? await this.uploadRepository.existsBy({
						relatedEntityType: options.relatedEntityType,
						relatedEntityId: options.relatedEntityId,
						isPrimary: true,
					})
				: false;

		const isPrimary = options?.isPrimary ?? !hasExistingPrimary;
		const sortOrder = options?.sortOrder ?? 0;

		const upload = await this.saveUploadRecord({
			file,
			altText: options?.altText,
			relatedEntityType: options?.relatedEntityType,
			relatedEntityId: options?.relatedEntityId,
			isPrimary,
			sortOrder,
		});

		return this.toResponseDto(upload);
	}

	private async saveUploadRecord(data: UploadFileData): Promise<Upload> {
		const { file, altText, relatedEntityType, relatedEntityId, isPrimary, sortOrder } = data;

		// If this is set as primary, unset any existing primary for this entity
		if (isPrimary && relatedEntityType && relatedEntityId) {
			await this.uploadRepository.update(
				{ relatedEntityType, relatedEntityId, isPrimary: true },
				{ isPrimary: false },
			);
		}

		const upload = this.uploadRepository.create({
			originalName: file.originalname,
			storedName: file.filename,
			mimeType: file.mimetype,
			size: file.size,
			url: `/uploads/images/${file.filename}`,
			altText: altText ?? null,
			relatedEntityType: relatedEntityType ?? null,
			relatedEntityId: relatedEntityId ?? null,
			isPrimary: isPrimary ?? false,
			sortOrder: sortOrder ?? 0,
		});

		return this.uploadRepository.save(upload);
	}

	async findById(id: string): Promise<UploadResponseDto> {
		const upload = await this.uploadRepository.findOne({ where: { id } });
		if (!upload) {
			throw new NotFoundException(`تصویر با شناسه ${id} یافت نشد`);
		}
		return this.toResponseDto(upload);
	}

	async findAll(): Promise<UploadResponseDto[]> {
		const uploads = await this.uploadRepository.find({
			order: { createdAt: 'DESC' },
		});
		return uploads.map((upload) => this.toResponseDto(upload));
	}

	async findByRelatedEntity(entityType: string, entityId: string): Promise<UploadResponseDto[]> {
		const uploads = await this.uploadRepository.find({
			where: { relatedEntityType: entityType, relatedEntityId: entityId },
			order: { sortOrder: 'ASC', createdAt: 'ASC' },
		});
		return uploads.map((upload) => this.toResponseDto(upload));
	}

	async setPrimary(id: string): Promise<UploadResponseDto> {
		const upload = await this.uploadRepository.findOne({ where: { id } });
		if (!upload) {
			throw new NotFoundException(`تصویر با شناسه ${id} یافت نشد`);
		}

		if (!upload.relatedEntityType || !upload.relatedEntityId) {
			throw new BadRequestException('این تصویر به هیچ موجودیتی مرتبط نیست');
		}

		await this.uploadRepository.update(
			{
				relatedEntityType: upload.relatedEntityType,
				relatedEntityId: upload.relatedEntityId,
				isPrimary: true,
			},
			{ isPrimary: false },
		);

		upload.isPrimary = true;
		await this.uploadRepository.save(upload);

		return this.toResponseDto(upload);
	}

	async reorder(dto: ReorderUploadsDto): Promise<UploadResponseDto[]> {
		const { relatedEntityType, relatedEntityId, uploads } = dto;

		const uploadEntities = await this.uploadRepository.findBy({
			relatedEntityType,
			relatedEntityId,
			id: In(uploads.map((u) => u.uploadId)),
		});

		if (uploadEntities.length !== uploads.length) {
			throw new BadRequestException(
				'برخی از تصاویر یافت نشدند یا به این موجودیت تعلق ندارند',
			);
		}

		for (const item of uploads) {
			await this.uploadRepository.update(
				{ id: item.uploadId, relatedEntityType, relatedEntityId },
				{ sortOrder: item.sortOrder },
			);
		}

		const updated = await this.uploadRepository.find({
			where: { relatedEntityType, relatedEntityId },
			order: { sortOrder: 'ASC', createdAt: 'ASC' },
		});

		return updated.map((upload) => this.toResponseDto(upload));
	}

	async delete(id: string): Promise<DeleteUploadResponseDto> {
		const upload = await this.uploadRepository.findOne({ where: { id } });
		if (!upload) {
			throw new NotFoundException(`تصویر با شناسه ${id} یافت نشد`);
		}

		// Delete physical file
		const filePath = resolve(process.cwd(), 'uploads', 'images', upload.storedName);
		try {
			await unlink(filePath);
		} catch (error) {
			// File might not exist, log but don't throw
			console.warn(`Failed to delete physical file: ${filePath}`, error);
		}

		// If this was primary, promote the next one
		const wasPrimary = upload.isPrimary;
		const relatedEntityType = upload.relatedEntityType;
		const relatedEntityId = upload.relatedEntityId;

		// Delete database record
		await this.uploadRepository.remove(upload);

		if (wasPrimary && relatedEntityType && relatedEntityId) {
			const nextImage = await this.uploadRepository.findOne({
				where: { relatedEntityType, relatedEntityId },
				order: { sortOrder: 'ASC', createdAt: 'ASC' },
			});
			if (nextImage) {
				nextImage.isPrimary = true;
				await this.uploadRepository.save(nextImage);
			}
		}

		return {
			deleted: true,
			message: 'تصویر با موفقیت حذف شد',
		};
	}

	async deleteByRelatedEntity(
		entityType: string,
		entityId: string,
	): Promise<DeleteUploadResponseDto> {
		const uploads = await this.uploadRepository.find({
			where: { relatedEntityType: entityType, relatedEntityId: entityId },
		});

		if (uploads.length === 0) {
			throw new NotFoundException(
				`هیچ تصویری برای ${entityType} با شناسه ${entityId} یافت نشد`,
			);
		}

		for (const upload of uploads) {
			const filePath = resolve(process.cwd(), 'uploads', 'images', upload.storedName);
			try {
				await unlink(filePath);
			} catch (error) {
				console.warn(`Failed to delete physical file: ${filePath}`, error);
			}
		}

		await this.uploadRepository.remove(uploads);

		return {
			deleted: true,
			message: `${uploads.length} تصویر با موفقیت حذف شدند`,
		};
	}

	private toResponseDto(upload: Upload): UploadResponseDto {
		return {
			id: upload.id,
			originalName: upload.originalName,
			storedName: upload.storedName,
			mimeType: upload.mimeType,
			size: upload.size,
			url: upload.url,
			altText: upload.altText,
			relatedEntityType: upload.relatedEntityType,
			relatedEntityId: upload.relatedEntityId,
			isPrimary: upload.isPrimary,
			sortOrder: upload.sortOrder,
			createdAt: upload.createdAt,
		};
	}

	getUploadUrl(storedName: string): string {
		return `/uploads/images/${storedName}`;
	}
}
