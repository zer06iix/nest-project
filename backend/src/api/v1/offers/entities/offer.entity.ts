import { Entity, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { NanoidEntity } from '../../common/entities/nanoid.entity';

@Entity('offers')
export class Offer extends NanoidEntity {
	@Column({ name: 'product_id' })
	productId!: string;

	@Column({ name: 'store_id', type: 'varchar', nullable: true })
	storeId!: string | null;

	@Column({ type: 'decimal', precision: 20, scale: 6 })
	discountPrice!: string;

	@Column({ type: 'decimal', precision: 20, scale: 6, nullable: true })
	originalPrice!: string | null;

	@Column({ name: 'start_date', type: 'timestamptz', nullable: true })
	startDate!: Date | null;

	@Column({ name: 'end_date', type: 'timestamptz', nullable: true })
	endDate!: Date | null;

	@Column({ name: 'is_active', default: true })
	isActive!: boolean;

	@CreateDateColumn({ name: 'created_at' })
	createdAt!: Date;

	@UpdateDateColumn({ name: 'updated_at' })
	updatedAt!: Date;
}
