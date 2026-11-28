import { Entity, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { NanoidEntity } from '../../common/entities/nanoid.entity';

@Entity('settings')
export class Setting extends NanoidEntity {
	@Column({ unique: true })
	key!: string;

	@Column({ type: 'text' })
	value!: string;

	@Column({ name: 'value_type', default: 'string' })
	valueType!: string;

	@Column({ name: 'description', type: 'varchar', nullable: true })
	description!: string | null;

	@Column({ name: 'is_active', default: true })
	isActive!: boolean;

	@CreateDateColumn({ name: 'created_at' })
	createdAt!: Date;

	@UpdateDateColumn({ name: 'updated_at' })
	updatedAt!: Date;
}
