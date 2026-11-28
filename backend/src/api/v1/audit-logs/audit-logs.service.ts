import {
	BadRequestException,
	Injectable,
	NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuditLog } from './entities/audit-log.entity';
import { QueryAuditLogsDto } from './dto/audit-log.dto';

@Injectable()
export class AuditLogsService {
	constructor(
		@InjectRepository(AuditLog)
		private readonly auditLogRepository: Repository<AuditLog>,
	) {}

	async create(
		adminId: string | null,
		action: string,
		entityType: string,
		entityId: string | null,
		details: string | null,
	) {
		const auditLog = this.auditLogRepository.create({
			adminId,
			action,
			entityType,
			entityId,
			details,
		});
		return this.auditLogRepository.save(auditLog);
	}

	async findAll(query: QueryAuditLogsDto) {
		const builder = this.auditLogRepository.createQueryBuilder('auditLog');
		if (query.adminId) {
			builder.andWhere('auditLog.adminId = :adminId', { adminId: query.adminId });
		}
		if (query.action) {
			builder.andWhere('auditLog.action ILIKE :action', {
				action: `%${query.action.trim()}%`,
			});
		}
		if (query.entityType) {
			builder.andWhere('auditLog.entityType = :entityType', { entityType: query.entityType });
		}
		builder.orderBy('auditLog.createdAt', 'DESC');
		builder.skip((query.page - 1) * query.limit).take(query.limit);
		const [items, total] = await builder.getManyAndCount();
		return { items, total, page: query.page, limit: query.limit };
	}

	async findOne(id: string) {
		const auditLog = await this.auditLogRepository.findOneBy({ id });
		if (!auditLog) throw new NotFoundException('Audit log not found');
		return auditLog;
	}
}
