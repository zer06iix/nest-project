import { Entity, Column, CreateDateColumn, UpdateDateColumn, Index, OneToOne } from 'typeorm';
import { NanoidEntity } from '../../common/entities/nanoid.entity';
import { Store } from '../../stores/entities/store.entity';

@Entity('sellers')
@Index('uq_sellers_user_id', ['userId'], { unique: true })
export class Seller extends NanoidEntity {
	@Column({ name: 'user_id', type: 'varchar', nullable: true })
	userId!: string | null;

	@Column({ name: 'business_name' })
	businessName!: string;

	@Column({ name: 'contact_phone', type: 'varchar', nullable: true })
	contactPhone!: string | null;

	@Column({
		type: 'enum',
		enum: ['pending', 'active', 'suspended', 'rejected'],
		default: 'pending',
	})
	status!: string;

	@Column({ type: 'decimal', precision: 10, scale: 2, default: '0.00' })
	commissionRate!: string;

	@Column({ type: 'text', nullable: true })
	description!: string | null;

	@Column({ name: 'is_active', default: true })
	isActive!: boolean;

	@CreateDateColumn({ name: 'created_at' })
	createdAt!: Date;

	@UpdateDateColumn({ name: 'updated_at' })
	updatedAt!: Date;

	@OneToOne(() => Store, (store) => store.seller)
	store?: Store;
}
