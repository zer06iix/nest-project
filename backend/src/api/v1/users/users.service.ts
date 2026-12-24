import {
	Injectable,
	NotFoundException,
	ConflictException,
	BadRequestException,
	ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { plainToInstance } from 'class-transformer';
import { isStaffRole } from '@rookteen/shared';
import { ROLE_PERMISSIONS } from '../common/constants/role-permissions.constant';
import { Permission } from '../common/enums/permission.enum';
import type { AuthenticatedUser } from '../common/types/authenticated-user';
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
	) {}

	private async assertActorCan(actor: AuthenticatedUser | undefined, permission: Permission) {
		const current = actor && (await this.userRepository.findOneBy({ id: actor.id }));
		if (!current || !ROLE_PERMISSIONS[current.role].includes(permission)) {
			throw new ForbiddenException('شما مجوز انجام این عملیات را ندارید');
		}
	}

	private normalizePhone(phone: string): string {
		const normalized = normalizeIranPhoneNumber(phone);
		if (!normalized) throw new BadRequestException('شماره موبایل معتبر نیست');
		return normalized;
	}

	async create(createUserDto: CreateUserDto, actor?: AuthenticatedUser) {
		if (isStaffRole(createUserDto.role)) {
			await this.assertActorCan(actor, Permission.USERS_ASSIGN_ADMIN);
		}

		const normalizedPhone = this.normalizePhone(createUserDto.phoneNumber);
		const existingUser = await this.userRepository.findOne({
			where: { phoneNumber: normalizedPhone },
		});
		if (existingUser) throw new ConflictException('کاربر با این مشخصات وجود دارد');

		if (createUserDto.password === undefined) {
			throw new BadRequestException('گذرواژه الزامی است');
		}

		const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
		const newUser = this.userRepository.create({
			...createUserDto,
			phoneNumber: normalizedPhone,
			password: hashedPassword,
		});
		const savedUser = await this.userRepository.save(newUser);

		return this.sanitizeUser(savedUser);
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

	async update(id: string, updateUserDto: UpdateUserDto, actor: AuthenticatedUser) {
		const target = await this.userRepository.findOneByOrFail({ id });
		const { role } = updateUserDto;
		const changesRole = role !== undefined && role !== target.role;

		if (changesRole && (isStaffRole(role) || isStaffRole(target.role))) {
			await this.assertActorCan(actor, Permission.USERS_ASSIGN_ADMIN);
		} else if (isStaffRole(target.role) && actor.id !== target.id) {
			await this.assertActorCan(actor, Permission.USERS_ASSIGN_ADMIN);
		}

		await this.userRepository.update(id, {
			displayName: updateUserDto.displayName,
			role: updateUserDto.role,
		});
		const user = await this.userRepository.findOneByOrFail({ id });

		return this.sanitizeUser(user);
	}

	async updateHashedRefreshToken(id: string, hashedRefreshToken: string | null) {
		if (hashedRefreshToken === undefined) throw new NotFoundException('توکنی پیدا نشد');

		await this.userRepository.update(id, { hashedRefreshToken });
	}

	async remove(id: string, actor: AuthenticatedUser) {
		const target = await this.userRepository.findOneByOrFail({ id });
		if (isStaffRole(target.role)) {
			await this.assertActorCan(actor, Permission.USERS_REMOVE_ADMIN);
		}

		const result = await this.userRepository.delete({ id });

		if (result.affected === 0) throw new NotFoundException(`کاربر با آیدی ${id} پیدا نشد`);
	}

	async findOneByIdInternal(id: string): Promise<User> {
		const user = await this.userRepository.findOneByOrFail({ id });

		if (!user) throw new NotFoundException(`کاربر با آیدی ${id} پیدا نشد`);

		return user;
	}

	async findOneByPhoneInternal(phoneNumber: string): Promise<User> {
		const normalizedPhone = this.normalizePhone(phoneNumber);
		const user = await this.userRepository.findOneBy({
			phoneNumber: normalizedPhone,
		});

		if (!user) throw new NotFoundException(`کاربر با شماره تماس ${phoneNumber} پیدا نشد`);

		return user;
	}

	private sanitizeUser(user: User): UserResponseDto {
		return plainToInstance(UserResponseDto, user, {
			excludeExtraneousValues: true,
		});
	}

	private sanitizeUsers(users: User[]): UserResponseDto[] {
		return users.map((user) => this.sanitizeUser(user));
	}
}
