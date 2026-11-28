import {
	BadRequestException,
	ConflictException,
	Injectable,
	NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import { Review } from './entities/review.entity';
import { CreateReviewDto } from './dto/review.dto';
import { UpdateReviewDto } from './dto/review.dto';
import { QueryReviewsDto } from './dto/review.dto';

@Injectable()
export class ReviewsService {
	constructor(
		@InjectRepository(Review)
		private readonly reviewRepository: Repository<Review>,
	) {}

	async create(dto: CreateReviewDto) {
		return this.saveWithConflict(
			() => this.reviewRepository.save(this.reviewRepository.create(dto)),
			'A review for this product and user already exists',
		);
	}

	async findAll(query: QueryReviewsDto) {
		const builder = this.reviewRepository.createQueryBuilder('review');
		if (query.productId) {
			builder.andWhere('review.productId = :productId', { productId: query.productId });
		}
		if (query.status) {
			builder.andWhere('review.status = :status', { status: query.status });
		}
		builder.orderBy('review.createdAt', 'DESC');
		builder.skip((query.page - 1) * query.limit).take(query.limit);
		const [items, total] = await builder.getManyAndCount();
		return { items, total, page: query.page, limit: query.limit };
	}

	async findOne(id: string) {
		const review = await this.reviewRepository.findOneBy({ id });
		if (!review) throw new NotFoundException('Review not found');
		return review;
	}

	async update(id: string, dto: UpdateReviewDto) {
		const review = await this.reviewRepository.findOneBy({ id });
		if (!review) throw new NotFoundException('Review not found');
		if (Object.keys(dto).length === 0) {
			throw new BadRequestException('At least one review field must be provided');
		}
		Object.assign(review, dto);
		return this.saveWithConflict(
			() => this.reviewRepository.save(review),
			'A review for this product and user already exists',
		);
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
