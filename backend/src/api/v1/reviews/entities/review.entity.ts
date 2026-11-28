import { Entity, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { NanoidEntity } from '../../common/entities/nanoid.entity';

@Entity('reviews')
export class Review extends NanoidEntity {
	@Column({ name: 'product_id' })
	productId!: string;

	@Column({ name: 'user_id', type: 'varchar', nullable: true })
	userId!: string | null;

	@Column({ type: 'int', default: 0 })
	rating!: number;

	@Column({ type: 'text', nullable: true })
	comment!: string | null;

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
