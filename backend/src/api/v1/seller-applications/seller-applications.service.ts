import {
	BadRequestException,
	ConflictException,
	ForbiddenException,
	Injectable,
	NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, EntityManager, QueryFailedError, Repository } from 'typeorm';
import { SellerApplication } from './entities/seller-application.entity';
import { Seller } from '../sellers/entities/seller.entity';
import { Store } from '../stores/entities/store.entity';
import { User } from '../users/entities/user.entity';
import { Role } from '../common/enums/role.enum';
import { StoreStatus } from '../stores/enums/store-status.enum';
import { CreateSellerApplicationDto } from './dto/create-seller-application.dto';
import { UpdateSellerApplicationDto } from './dto/update-seller-application.dto';
import { UpdateOwnSellerApplicationDto } from './dto/update-own-seller-application.dto';
import { QuerySellerApplicationsDto } from './dto/query-seller-application.dto'; 

@Injectable()
export class SellerApplicationsService {
	constructor(
		@InjectRepository(SellerApplication)
		private readonly applicationRepository: Repository<SellerApplication>,
		private readonly dataSource: DataSource,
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

		const statusCountsQuery = this.applicationRepository
			.createQueryBuilder('application')
			.select('application.status', 'status')
			.addSelect('COUNT(*)', 'count')
			.groupBy('application.status');

		const [[items, total], statusRows] = await Promise.all([
			builder.getManyAndCount(),
			statusCountsQuery.getRawMany<{ status: string; count: string }>(),
		]);

		const statusCounts = {
			pending: 0,
			approved: 0,
			rejected: 0,
		};

		for (const row of statusRows) {
			if (row.status === 'pending' || row.status === 'approved' || row.status === 'rejected') {
				statusCounts[row.status] = Number(row.count);
			}
		}

		return { items, total, page: query.page, limit: query.limit, statusCounts };
	}

	async findOne(id: string) {
		const application = await this.applicationRepository.findOneBy({ id });
		if (!application) throw new NotFoundException('Seller application not found');
		return application;
	}

	findByUserId(userId: string) {
		return this.applicationRepository.findOneBy({ userId });
	}

	async updateMine(userId: string, dto: UpdateOwnSellerApplicationDto) {
		if (Object.keys(dto).length === 0) {
			throw new BadRequestException('At least one editable field must be provided');
		}

		return this.dataSource.transaction(async (manager) => {
			const applications = manager.getRepository(SellerApplication);
			const application = await applications.findOne({
				where: { userId },
				lock: { mode: 'pessimistic_write' },
			});
			if (!application) throw new NotFoundException('Seller application not found');
			if (application.status !== 'pending') {
				throw new ConflictException('Only pending seller applications can be edited');
			}

			Object.assign(application, dto);
			return applications.save(application);
		});
	}

	async update(id: string, dto: UpdateSellerApplicationDto, reviewerId: string) {
		if (Object.keys(dto).length === 0) {
			throw new BadRequestException('At least one field must be provided');
		}

		return this.dataSource.transaction(async (manager) => {
			const reviewer = await manager.getRepository(User).findOne({
				where: { id: reviewerId },
				lock: { mode: 'pessimistic_write' },
			});
			if (!reviewer || (reviewer.role !== Role.ADMIN && reviewer.role !== Role.OWNER)) {
				throw new ForbiddenException('فقط مدیران می‌توانند درخواست فروشندگی را بررسی کنند');
			}

			const applications = manager.getRepository(SellerApplication);
			const application = await applications.findOne({
				where: { id },
				lock: { mode: 'pessimistic_write' },
			});
			if (!application) throw new NotFoundException('Seller application not found');

			Object.assign(application, dto);
			if (application.status === 'approved') {
				await this.ensureSellerAndStore(application, manager);
			}
			return applications.save(application);
		});
	}

	private async ensureSellerAndStore(
		application: SellerApplication,
		manager: EntityManager,
	): Promise<void> {
		if (!application.userId) {
			throw new BadRequestException(
				'Cannot approve a seller application without an associated user',
			);
		}
		const user = await manager.getRepository(User).findOne({
			where: { id: application.userId },
			lock: { mode: 'pessimistic_write' },
		});
		if (!user) {
			throw new BadRequestException('Cannot approve an application for a missing user');
		}
		if (user.role === Role.USER) {
			user.role = Role.SELLER;
			await manager.getRepository(User).save(user);
		}

		const sellers = manager.getRepository(Seller);
		let seller = await sellers.findOneBy({ userId: application.userId });
		if (!seller) {
			seller = await sellers.save(
				sellers.create({
					userId: application.userId,
					businessName: application.shopName,
					contactPhone: application.contactPhone,
					description: application.description,
					status: 'active',
					isActive: true,
				}),
			);
		} else if (seller.status === 'pending') {
			seller.status = 'active';
			seller.isActive = true;
			seller = await sellers.save(seller);
		}

		const stores = manager.getRepository(Store);
		const existingStore = await stores.findOneBy({ sellerId: seller.id });
		if (existingStore) return;

		const readableSlug = application.shopName
			.normalize('NFKD')
			.toLowerCase()
			.replace(/[^a-z0-9]+/g, '-')
			.replace(/^-+|-+$/g, '')
			.slice(0, 220);
		const slug = `${readableSlug || 'store'}-${seller.id}`;
		await stores.save(
			stores.create({
				sellerId: seller.id,
				name: application.shopName,
				slug,
				description: application.description,
				website: application.websiteUrl,
				phone: application.contactPhone,
				status: StoreStatus.PENDING,
			}),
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
