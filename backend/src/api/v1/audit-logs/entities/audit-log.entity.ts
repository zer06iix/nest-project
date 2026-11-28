import { Entity, Column, CreateDateColumn } from 'typeorm';
import { NanoidEntity } from '../../common/entities/nanoid.entity';

@Entity('audit_logs')
export class AuditLog extends NanoidEntity {
	@Column({ name: 'admin_id', type: 'varchar', nullable: true })
	adminId!: string | null;

	@Column({ name: 'action' })
	action!: string;

	@Column({ name: 'entity_type' })
	entityType!: string;

	@Column({ name: 'entity_id', type: 'varchar', nullable: true })
	entityId!: string | null;

	@Column({ type: 'text', nullable: true })
	details!: string | null;

	@CreateDateColumn({ name: 'created_at' })
	createdAt!: Date;
}
