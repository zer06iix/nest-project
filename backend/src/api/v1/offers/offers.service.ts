import {
	BadRequestException,
	ConflictException,
	Injectable,
	NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import { Offer } from './entities/offer.entity';
import { CreateOfferDto } from './dto/offer.dto';
import { UpdateOfferDto } from './dto/offer.dto';
import { QueryOffersDto } from './dto/offer.dto';

@Injectable()
export class OffersService {
	constructor(
		@InjectRepository(Offer)
		private readonly offerRepository: Repository<Offer>,
	) {}

	async create(dto: CreateOfferDto) {
		return this.saveWithConflict(
			() => this.offerRepository.save(this.offerRepository.create(dto)),
			'An offer for this product already exists',
		);
	}

	async findAll(query: QueryOffersDto) {
		const builder = this.offerRepository.createQueryBuilder('offer');
		if (query.productId) {
			builder.andWhere('offer.productId = :productId', { productId: query.productId });
		}
		if (query.storeId) {
			builder.andWhere('offer.storeId = :storeId', { storeId: query.storeId });
		}
		if (query.isActive !== undefined) {
			builder.andWhere('offer.isActive = :isActive', { isActive: query.isActive });
		}
		builder.orderBy('offer.createdAt', 'DESC');
		builder.skip((query.page - 1) * query.limit).take(query.limit);
		const [items, total] = await builder.getManyAndCount();
		return { items, total, page: query.page, limit: query.limit };
	}

	async findOne(id: string) {
		const offer = await this.offerRepository.findOneBy({ id });
		if (!offer) throw new NotFoundException('Offer not found');
		return offer;
	}

	async update(id: string, dto: UpdateOfferDto) {
		const offer = await this.offerRepository.findOneBy({ id });
		if (!offer) throw new NotFoundException('Offer not found');
		if (Object.keys(dto).length === 0) {
			throw new BadRequestException('At least one offer field must be provided');
		}
		Object.assign(offer, dto);
		return this.saveWithConflict(
			() => this.offerRepository.save(offer),
			'An offer for this product already exists',
		);
	}

	async deactivate(id: string) {
		const offer = await this.offerRepository.findOneBy({ id });
		if (!offer) throw new NotFoundException('Offer not found');
		offer.isActive = false;
		await this.offerRepository.save(offer);
		return { id: offer.id, isActive: offer.isActive };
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
