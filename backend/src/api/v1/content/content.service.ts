import {
	BadRequestException,
	ConflictException,
	Injectable,
	NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import { Content } from './entities/content.entity';
import { CreateContentDto } from './dto/content.dto';
import { UpdateContentDto } from './dto/content.dto';
import { QueryContentDto } from './dto/content.dto';

@Injectable()
export class ContentService {
	constructor(
		@InjectRepository(Content)
		private readonly contentRepository: Repository<Content>,
	) {}

	async create(dto: CreateContentDto) {
		return this.saveWithConflict(
			() => this.contentRepository.save(this.contentRepository.create(dto)),
			'Content with this title already exists',
		);
	}

	async findAll(query: QueryContentDto) {
		const builder = this.contentRepository.createQueryBuilder('content');
		if (query.contentType) {
			builder.andWhere('content.contentType = :contentType', {
				contentType: query.contentType,
			});
		}
		if (query.isActive !== undefined) {
			builder.andWhere('content.isActive = :isActive', { isActive: query.isActive });
		}
		builder.orderBy('content.createdAt', 'DESC');
		builder.skip((query.page - 1) * query.limit).take(query.limit);
		const [items, total] = await builder.getManyAndCount();
		return { items, total, page: query.page, limit: query.limit };
	}

	async findOne(id: string) {
		const content = await this.contentRepository.findOneBy({ id });
		if (!content) throw new NotFoundException('Content not found');
		return content;
	}

	async update(id: string, dto: UpdateContentDto) {
		const content = await this.contentRepository.findOneBy({ id });
		if (!content) throw new NotFoundException('Content not found');
		if (Object.keys(dto).length === 0) {
			throw new BadRequestException('At least one content field must be provided');
		}
		Object.assign(content, dto);
		return this.saveWithConflict(
			() => this.contentRepository.save(content),
			'Content with this title already exists',
		);
	}

	async deactivate(id: string) {
		const content = await this.contentRepository.findOneBy({ id });
		if (!content) throw new NotFoundException('Content not found');
		content.isActive = false;
		await this.contentRepository.save(content);
		return { id: content.id, isActive: content.isActive };
	}

	private async saveWithConflict<T>(save: () => Promise<T>, message: string): Promise<T> {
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
				throw new ConflictException(message);
			}
			throw error;
		}
	}
}
