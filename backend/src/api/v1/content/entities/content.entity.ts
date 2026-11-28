import { Entity, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { NanoidEntity } from '../../common/entities/nanoid.entity';

@Entity('content_items')
export class Content extends NanoidEntity {
	@Column({ name: 'content_type' })
	contentType!: string;

	@Column({ name: 'title' })
	title!: string;

	@Column({ type: 'text', nullable: true })
	body!: string | null;

	@Column({ name: 'image_url', type: 'varchar', nullable: true })
	imageUrl!: string | null;

	@Column({ name: 'target_url', type: 'varchar', nullable: true })
	targetUrl!: string | null;

	@Column({ name: 'is_active', default: true })
	isActive!: boolean;

	@CreateDateColumn({ name: 'created_at' })
	createdAt!: Date;

	@UpdateDateColumn({ name: 'updated_at' })
	updatedAt!: Date;
}
