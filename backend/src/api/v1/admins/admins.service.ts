import {
	BadRequestException,
	ConflictException,
	Injectable,
	NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import { Admin } from './entities/admin.entity';
import { CreateAdminDto } from './dto/admin.dto';
import { UpdateAdminDto } from './dto/admin.dto';
import { QueryAdminsDto } from './dto/admin.dto';

@Injectable()
export class AdminsService {
	constructor(
		@InjectRepository(Admin)
		private readonly adminRepository: Repository<Admin>,
	) {}

	async create(dto: CreateAdminDto) {
		if (await this.adminRepository.existsBy({ userId: dto.userId })) {
			throw new ConflictException('An admin profile already exists for this user');
		}
		if (dto.email && (await this.adminRepository.existsBy({ email: dto.email }))) {
			throw new ConflictException('An admin with this email already exists');
		}
		return this.saveWithConflict(
			() => this.adminRepository.save(this.adminRepository.create(dto)),
			'An admin with this user already exists',
		);
	}

	async findAll(query: QueryAdminsDto) {
		const builder = this.adminRepository.createQueryBuilder('admin');
		if (query.role) {
			builder.andWhere('admin.role = :role', { role: query.role });
		}
		if (query.search) {
			builder.andWhere(
				'(admin.displayName ILIKE :search OR admin.email ILIKE :search)',
				{ search: `%${query.search.trim()}%` },
			);
		}
		builder.orderBy('admin.createdAt', 'DESC');
		builder.skip((query.page - 1) * query.limit).take(query.limit);
		const [items, total] = await builder.getManyAndCount();
		return { items, total, page: query.page, limit: query.limit };
	}

	async findOne(id: string) {
		const admin = await this.adminRepository.findOneBy({ id });
		if (!admin) throw new NotFoundException('Admin not found');
		return admin;
	}

	async update(id: string, dto: UpdateAdminDto) {
		const admin = await this.adminRepository.findOneBy({ id });
		if (!admin) throw new NotFoundException('Admin not found');
		if (Object.keys(dto).length === 0) {
			throw new BadRequestException('At least one admin field must be provided');
		}
		if (dto.email && dto.email !== admin.email) {
			if (await this.adminRepository.existsBy({ email: dto.email })) {
				throw new ConflictException('An admin with this email already exists');
			}
		}
		Object.assign(admin, dto);
		return this.saveWithConflict(
			() => this.adminRepository.save(admin),
			'An admin with this email already exists',
		);
	}

	async deactivate(id: string) {
		const admin = await this.adminRepository.findOneBy({ id });
		if (!admin) throw new NotFoundException('Admin not found');
		admin.isActive = false;
		await this.adminRepository.save(admin);
		return { id: admin.id, isActive: admin.isActive };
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
