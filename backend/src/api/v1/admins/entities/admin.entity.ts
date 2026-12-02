import { Entity, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { NanoidEntity } from '../../common/entities/nanoid.entity';

@Entity('admins')
export class Admin extends NanoidEntity {
	@Column({ name: 'user_id', type: 'varchar', nullable: true })
	userId!: string | null;

	@Column({ name: 'display_name' })
	displayName!: string;

	@Column({ type: 'varchar', nullable: true })
	email!: string | null;

	@Column({
		type: 'enum',
		enum: [
			'super_admin',
			'admin',
			'product_manager',
			'seller_manager',
			'support_manager',
			'analyst',
		],
		default: 'admin',
	})
	role!: string;

	@Column({ name: 'is_active', default: true })
	isActive!: boolean;

	@CreateDateColumn({ name: 'created_at' })
	createdAt!: Date;

	@UpdateDateColumn({ name: 'updated_at' })
	updatedAt!: Date;
}
