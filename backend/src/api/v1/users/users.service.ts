import {
	Injectable,
	NotFoundException,
	ConflictException,
	BadRequestException,
	ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { plainToInstance } from 'class-transformer';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { UserResponseDto } from './dto/user-response.dto';
import { Role } from '../common/enums/role.enum';
import { normalizeIranPhoneNumber } from '../common/utils/phone';

@Injectable()
export class UsersService {
	constructor(
		@InjectRepository(User)
		private readonly userRepository: Repository<User>,
		private readonly dataSource: DataSource,
	) {}

	private normalizePhone(phone: string): string {
		const normalized = normalizeIranPhoneNumber(phone);
		if (!normalized) throw new BadRequestException('شماره موبایل معتبر نیست');
		return normalized;
	}

	async create(createUserDto: CreateUserDto, actorId?: string) {
		const normalizedPhone = this.normalizePhone(createUserDto.phoneNumber);
		if (createUserDto.password === undefined) {
			throw new BadRequestException('گذرواژه الزامی است');
		}
		const requestedRole = createUserDto.role ?? Role.USER;
		if (requestedRole === Role.OWNER || requestedRole === Role.SELLER) {
			throw new ForbiddenException('نقش مالک یا فروشنده از این مسیر قابل ایجاد نیست');
		}
		const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

		return this.dataSource.transaction(async (manager) => {
			const users = manager.getRepository(User);
			if (actorId) {
				const actor = await users.findOne({
					where: { id: actorId },
					lock: { mode: 'pessimistic_write' },
				});
				if (!actor || (actor.role !== Role.ADMIN && actor.role !== Role.OWNER)) {
					throw new ForbiddenException('شما مجوز ساخت کاربر را ندارید');
				}
				if (actor.role === Role.ADMIN && requestedRole !== Role.USER) {
					throw new ForbiddenException('مدیران فقط می‌توانند کاربر عادی ایجاد کنند');
				}
			} else if (requestedRole !== Role.USER) {
				throw new ForbiddenException('ثبت‌نام عمومی فقط برای کاربران عادی مجاز است');
			}

			if (await users.existsBy({ phoneNumber: normalizedPhone })) {
				throw new ConflictException('کاربر با این مشخصات وجود دارد');
			}
			const newUser = users.create({
				...createUserDto,
				role: requestedRole,
				phoneNumber: normalizedPhone,
				password: hashedPassword,
			});
			return this.sanitizeUser(await users.save(newUser));
		});
	}

	async findAll(role?: Role, limit: number = 20, page: number = 1) {
		const query = this.userRepository.createQueryBuilder('users');
		if (role) {
			query.where('users.role = :role', { role });
		}

		query.skip((page - 1) * limit).take(limit);

		const users = await query.getMany();
		return this.sanitizeUsers(users);
	}

	async findOneById(id: string) {
		const user = await this.userRepository.findOneByOrFail({ id });

		if (!user) throw new NotFoundException(`کاربر با آیدی ${id} پیدا نشد`);

		return this.sanitizeUser(user);
	}

	async findOneByPhone(phoneNumber: string) {
		const normalizedPhone = this.normalizePhone(phoneNumber);
		const user = await this.userRepository.findOneBy({
			phoneNumber: normalizedPhone,
		});

		if (!user) throw new NotFoundException(`کاربر با شماره تماس ${phoneNumber} پیدا نشد`);

		return this.sanitizeUser(user);
	}

	async update(id: string, updateUserDto: UpdateUserDto, actorId: string) {
		return this.dataSource.transaction(async (manager) => {
			const users = manager.getRepository(User);
			const actor = await users.findOne({
				where: { id: actorId },
				lock: { mode: 'pessimistic_write' },
			});
			if (!actor) throw new ForbiddenException('کاربر احراز هویت نشده است');

			const user = await users.findOne({
				where: { id },
				lock: { mode: 'pessimistic_write' },
			});
			if (!user) throw new NotFoundException(`کاربر با آیدی ${id} پیدا نشد`);

			const isSelfUpdate = actor.id === user.id;
			if (updateUserDto.role === Role.OWNER || updateUserDto.role === Role.SELLER) {
				throw new ForbiddenException('نقش مالک یا فروشنده را نمی‌توان از این مسیر تعیین کرد');
			}
			if (user.role === Role.SELLER && updateUserDto.role !== undefined) {
				throw new ForbiddenException('نقش فروشنده فقط از مسیر بررسی درخواست تغییر می‌کند');
			}
			if (isSelfUpdate) {
				if (updateUserDto.role !== undefined) {
					throw new ForbiddenException('امکان تغییر نقش حساب خودتان وجود ندارد');
				}
			} else {
				if (actor.role !== Role.ADMIN && actor.role !== Role.OWNER) {
					throw new ForbiddenException('شما مجوز ویرایش کاربران را ندارید');
				}
				if (user.role === Role.OWNER) {
					throw new ForbiddenException('حساب مالک سیستم قابل ویرایش نیست');
				}
				if (actor.role === Role.ADMIN && user.role === Role.ADMIN) {
					throw new ForbiddenException('مدیران امکان ویرایش حساب مدیر دیگر را ندارند');
				}
				if (actor.role === Role.ADMIN && updateUserDto.role !== undefined && updateUserDto.role !== Role.USER) {
					throw new ForbiddenException('مدیران نمی‌توانند نقش مدیر یا مالک را تعیین کنند');
				}
			}

			if (updateUserDto.displayName !== undefined) {
				user.displayName = updateUserDto.displayName;
			}
			if (updateUserDto.role !== undefined) user.role = updateUserDto.role;
			const savedUser = await users.save(user);
			return this.sanitizeUser(savedUser);
		});
	}

	async updateHashedRefreshToken(id: string, hashedRefreshToken: string | null) {
		if (hashedRefreshToken === undefined) throw new NotFoundException('توکنی پیدا نشد');

		await this.userRepository.update(id, { hashedRefreshToken });
	}

	async remove(id: string, actorId: string) {
		return this.dataSource.transaction(async (manager) => {
			const users = manager.getRepository(User);
			const actor = await users.findOne({
				where: { id: actorId },
				lock: { mode: 'pessimistic_write' },
			});
			if (!actor) throw new ForbiddenException('کاربر احراز هویت نشده است');
			if (actor.role !== Role.ADMIN && actor.role !== Role.OWNER) {
				throw new ForbiddenException('شما مجوز حذف کاربران را ندارید');
			}

			const protectedRoles =
				actor.role === Role.OWNER ? [Role.OWNER] : [Role.OWNER, Role.ADMIN];
			const result = await users
				.createQueryBuilder()
				.delete()
				.from(User)
				.where('id = :id', { id })
				.andWhere('role NOT IN (:...protectedRoles)', { protectedRoles })
				.execute();
			if (result.affected && result.affected > 0) return;

			if (await users.existsBy({ id })) {
				throw new ForbiddenException('این حساب کاربری با سطح دسترسی شما قابل حذف نیست');
			}
			throw new NotFoundException(`کاربر با آیدی ${id} پیدا نشد`);
		});
	}

	// Includes sensitive fields like password and hashedRefreshToken
	async findOneByIdInternal(id: string): Promise<User> {
		const user = await this.userRepository.findOneByOrFail({ id });

		if (!user) throw new NotFoundException(`کاربر با آیدی ${id} پیدا نشد`);

		return user;
	}

	// Includes sensitive fields like password and hashedRefreshToken
	async findOneByPhoneInternal(phoneNumber: string): Promise<User> {
		const normalizedPhone = this.normalizePhone(phoneNumber);
		const user = await this.userRepository.findOneBy({
			phoneNumber: normalizedPhone,
		});

		if (!user) throw new NotFoundException(`کاربر با شماره تماس ${phoneNumber} پیدا نشد`);

		return user;
	}

	/**
	 * Sanitize user entity by removing sensitive fields (password, hashedRefreshToken)
	 * and returning a safe DTO for API responses
	 */
	private sanitizeUser(user: User): UserResponseDto {
		return plainToInstance(UserResponseDto, user, {
			excludeExtraneousValues: true,
		});
	}

	/**
	 * Sanitize multiple user entities
	 */
	private sanitizeUsers(users: User[]): UserResponseDto[] {
		return users.map((user) => this.sanitizeUser(user));
	}
}
