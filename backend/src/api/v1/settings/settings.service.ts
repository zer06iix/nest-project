import {
	BadRequestException,
	ConflictException,
	Injectable,
	NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import { Setting } from './entities/setting.entity';
import { CreateSettingDto } from './dto/setting.dto';
import { UpdateSettingDto } from './dto/setting.dto';
import { QuerySettingsDto } from './dto/setting.dto';

@Injectable()
export class SettingsService {
	constructor(
		@InjectRepository(Setting)
		private readonly settingRepository: Repository<Setting>,
	) {}

	async create(dto: CreateSettingDto) {
		if (await this.settingRepository.existsBy({ key: dto.key })) {
			throw new ConflictException('A setting with this key already exists');
		}
		return this.saveWithConflict(
			() => this.settingRepository.save(this.settingRepository.create(dto)),
			'A setting with this key already exists',
		);
	}

	async findAll(query: QuerySettingsDto) {
		const builder = this.settingRepository.createQueryBuilder('setting');
		if (query.isActive !== undefined) {
			builder.andWhere('setting.isActive = :isActive', { isActive: query.isActive });
		}
		builder.orderBy('setting.key', 'ASC');
		builder.skip((query.page - 1) * query.limit).take(query.limit);
		const [items, total] = await builder.getManyAndCount();
		return { items, total, page: query.page, limit: query.limit };
	}

	async findOne(id: string) {
		const setting = await this.settingRepository.findOneBy({ id });
		if (!setting) throw new NotFoundException('Setting not found');
		return setting;
	}

	async findByKey(key: string) {
		const setting = await this.settingRepository.findOneBy({ key });
		if (!setting) throw new NotFoundException('Setting not found');
		return setting;
	}

	async update(id: string, dto: UpdateSettingDto) {
		const setting = await this.settingRepository.findOneBy({ id });
		if (!setting) throw new NotFoundException('Setting not found');
		if (Object.keys(dto).length === 0) {
			throw new BadRequestException('At least one setting field must be provided');
		}
		Object.assign(setting, dto);
		return this.saveWithConflict(
			() => this.settingRepository.save(setting),
			'A setting with this key already exists',
		);
	}

	async deactivate(id: string) {
		const setting = await this.settingRepository.findOneBy({ id });
		if (!setting) throw new NotFoundException('Setting not found');
		setting.isActive = false;
		await this.settingRepository.save(setting);
		return { id: setting.id, isActive: setting.isActive };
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
