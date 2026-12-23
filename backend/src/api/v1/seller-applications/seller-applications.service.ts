import {
	BadRequestException,
	ConflictException,
	Injectable,
	NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import { SellerApplication } from './entities/seller-application.entity';
import { CreateSellerApplicationDto } from './dto/seller-application.dto';
import { UpdateSellerApplicationDto } from './dto/seller-application.dto';
import { QuerySellerApplicationsDto } from './dto/seller-application.dto';

@Injectable()
export class SellerApplicationsService {
	constructor(
		@InjectRepository(SellerApplication)
		private readonly applicationRepository: Repository<SellerApplication>,
	) {}

	async create(dto: CreateSellerApplicationDto, userId: string) {
		if (await this.applicationRepository.existsBy({ userId })) {
			throw new ConflictException('شما قبلا درخواست فروشنگی ثبت کرده اید.');
		}

		return this.saveWithConflict(
			() =>
				this.applicationRepository.save(
					this.applicationRepository.create({ ...dto, userId }),
				),
			'A seller application already exists for this user',
		);
	}

	async findAll(query: QuerySellerApplicationsDto) {
		const builder = this.applicationRepository.createQueryBuilder('application');
		if (query.status) {
			builder.andWhere('application.status = :status', { status: query.status });
		}
		if (query.search) {
			builder.andWhere(
				'(application.shopName ILIKE :search OR application.contactPhone ILIKE :search)',
				{ search: `%${query.search.trim()}%` },
			);
		}
		builder.orderBy('application.createdAt', 'DESC');
		builder.skip((query.page - 1) * query.limit).take(query.limit);
		const [items, total] = await builder.getManyAndCount();
		return { items, total, page: query.page, limit: query.limit };
	}

	async findOne(id: string) {
		const application = await this.applicationRepository.findOneBy({ id });
		if (!application) throw new NotFoundException('Seller application not found');
		return application;
	}

	async update(id: string, dto: UpdateSellerApplicationDto) {
		const application = await this.applicationRepository.findOneBy({ id });
		if (!application) throw new NotFoundException('Seller application not found');
		if (Object.keys(dto).length === 0) {
			throw new BadRequestException('At least one field must be provided');
		}
		Object.assign(application, dto);
		return this.applicationRepository.save(application);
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
