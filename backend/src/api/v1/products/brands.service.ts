import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import { Brand } from './entities/brand.entity';
import { CreateBrandDto } from './dto/create-brand.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';
import { UploadsService } from '../uploads/uploads.service';
import {
	MultipleUploadResponseDto,
	UploadResponseDto,
	DeleteUploadResponseDto,
} from '../uploads/dto/upload-response.dto';

@Injectable()
export class BrandsService {
	constructor(
		@InjectRepository(Brand)
		private readonly brandRepository: Repository<Brand>,
		private readonly uploadsService: UploadsService,
	) {}

	async create(dto: CreateBrandDto) {
		return this.saveWithConflict(() =>
			this.brandRepository.save(this.brandRepository.create(dto)),
		);
	}

	findAll() {
		return this.brandRepository.find({
			where: { isActive: true },
			order: { name: 'ASC' },
		});
	}

	async findOne(id: string) {
		const brand = await this.brandRepository.findOneBy({
			id,
			isActive: true,
		});
		if (!brand) throw new NotFoundException('Brand not found');
		return brand;
	}

	async update(id: string, dto: UpdateBrandDto) {
		const brand = await this.brandRepository.findOneBy({ id });
		if (!brand) throw new NotFoundException('Brand not found');
		Object.assign(brand, dto);
		return this.saveWithConflict(() => this.brandRepository.save(brand));
	}

	async deactivate(id: string) {
		const brand = await this.brandRepository.findOneBy({ id });
		if (!brand) throw new NotFoundException('Brand not found');
		brand.isActive = false;
		await this.brandRepository.save(brand);
		// Delete associated uploads
		await this.uploadsService.deleteByRelatedEntity('brand', id);
		return { id, isActive: false };
	}

	// Image upload methods using UploadsService
	async uploadImages(
		brandId: string,
		files: Express.Multer.File[],
	): Promise<MultipleUploadResponseDto> {
		await this.findOne(brandId);
		return this.uploadsService.uploadFiles(files, {
			relatedEntityType: 'brand',
			relatedEntityId: brandId,
		});
	}

	async uploadSingleImage(
		brandId: string,
		file: Express.Multer.File,
	): Promise<UploadResponseDto> {
		await this.findOne(brandId);
		return this.uploadsService.uploadSingleFile(file, {
			relatedEntityType: 'brand',
			relatedEntityId: brandId,
		});
	}

	async getBrandImages(brandId: string): Promise<UploadResponseDto[]> {
		await this.findOne(brandId);
		return this.uploadsService.findByRelatedEntity('brand', brandId);
	}

	async setPrimaryBrandImage(brandId: string, uploadId: string): Promise<UploadResponseDto> {
		await this.findOne(brandId);
		const upload = await this.uploadsService.findById(uploadId);
		if (upload.relatedEntityType !== 'brand' || upload.relatedEntityId !== brandId) {
			throw new ConflictException('این تصویر به این برند تعلق ندارد');
		}
		return this.uploadsService.setPrimary(uploadId);
	}

	async reorderBrandImages(
		brandId: string,
		uploads: { uploadId: string; sortOrder: number }[],
	): Promise<UploadResponseDto[]> {
		await this.findOne(brandId);
		return this.uploadsService.reorder({
			relatedEntityType: 'brand',
			relatedEntityId: brandId,
			uploads,
		});
	}

	async deleteBrandImage(brandId: string, uploadId: string): Promise<DeleteUploadResponseDto> {
		await this.findOne(brandId);
		const upload = await this.uploadsService.findById(uploadId);
		if (upload.relatedEntityType !== 'brand' || upload.relatedEntityId !== brandId) {
			throw new ConflictException('این تصویر به این برند تعلق ندارد');
		}
		return this.uploadsService.delete(uploadId);
	}

	private async saveWithConflict<T>(save: () => Promise<T>): Promise<T> {
		try {
			return await save();
		} catch (error) {
			if (
				error instanceof QueryFailedError &&
				error.driverError &&
				typeof error.driverError === 'object' &&
				error.driverError !== null &&
				'code' in error.driverError &&
				(error.driverError as { code?: unknown }).code === '23505'
			) {
				throw new ConflictException('A brand with this slug already exists');
			}
			throw error;
		}
	}
}
