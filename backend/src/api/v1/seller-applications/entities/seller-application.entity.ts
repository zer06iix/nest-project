import { Entity, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { NanoidEntity } from '../../common/entities/nanoid.entity';

@Entity('seller_applications')
export class SellerApplication extends NanoidEntity {
	@Column({ name: 'user_id', type: 'varchar', nullable: true })
	userId!: string | null;

	@Column({ name: 'shop_name' })
	shopName!: string;

	@Column({ name: 'website_url', type: 'varchar', nullable: true })
	websiteUrl!: string | null;

	@Column({ name: 'contact_phone', type: 'varchar', nullable: true })
	contactPhone!: string | null;

	@Column({ type: 'varchar', nullable: true })
	category!: string | null;

	@Column({ name: 'product_count', type: 'varchar', nullable: true })
	productCount!: string | null;

	@Column({ type: 'text', nullable: true })
	description!: string | null;

	@Column({
		type: 'enum',
		enum: ['pending', 'approved', 'rejected'],
		default: 'pending',
	})
	status!: string;

	@CreateDateColumn({ name: 'created_at' })
	createdAt!: Date;

	@UpdateDateColumn({ name: 'updated_at' })
	updatedAt!: Date;
}
