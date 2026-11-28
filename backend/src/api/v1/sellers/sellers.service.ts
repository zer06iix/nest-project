import {
	BadRequestException,
	ConflictException,
	Injectable,
	NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import { Seller } from './entities/seller.entity';
import { CreateSellerDto } from './dto/seller.dto';
import { UpdateSellerDto } from './dto/seller.dto';
import { QuerySellersDto } from './dto/seller.dto';

@Injectable()
export class SellersService {
	constructor(
		@InjectRepository(Seller)
		private readonly sellerRepository: Repository<Seller>,
	) {}

	async create(dto: CreateSellerDto) {
		if (await this.sellerRepository.existsBy({ userId: dto.userId })) {
			throw new ConflictException('A seller profile already exists for this user');
		}
		return this.saveWithConflict(
			() => this.sellerRepository.save(this.sellerRepository.create(dto)),
			'A seller with this user already exists',
		);
	}

	async findAll(query: QuerySellersDto) {
		const builder = this.sellerRepository.createQueryBuilder('seller');
		if (query.status) {
			builder.andWhere('seller.status = :status', { status: query.status });
		}
		if (query.search) {
			builder.andWhere(
				'(seller.businessName ILIKE :search OR seller.contactPhone ILIKE :search)',
				{ search: `%${query.search.trim()}%` },
			);
		}
		builder.orderBy('seller.createdAt', 'DESC');
		builder.skip((query.page - 1) * query.limit).take(query.limit);
		const [items, total] = await builder.getManyAndCount();
		return { items, total, page: query.page, limit: query.limit };
	}

	async findOne(id: string) {
		const seller = await this.sellerRepository.findOneBy({ id });
		if (!seller) throw new NotFoundException('Seller not found');
		return seller;
	}

	async update(id: string, dto: UpdateSellerDto) {
		const seller = await this.sellerRepository.findOneBy({ id });
		if (!seller) throw new NotFoundException('Seller not found');
		if (Object.keys(dto).length === 0) {
			throw new BadRequestException('At least one seller field must be provided');
		}
		Object.assign(seller, dto);
		return this.saveWithConflict(
			() => this.sellerRepository.save(seller),
			'A seller with this user already exists',
		);
	}

	async deactivate(id: string) {
		const seller = await this.sellerRepository.findOneBy({ id });
		if (!seller) throw new NotFoundException('Seller not found');
		seller.isActive = false;
		await this.sellerRepository.save(seller);
		return { id: seller.id, isActive: seller.isActive };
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
