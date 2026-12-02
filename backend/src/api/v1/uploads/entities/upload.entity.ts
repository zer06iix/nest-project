import { Column, CreateDateColumn, Entity, Index } from 'typeorm';
import { Nanoid8Entity } from '../../common/entities/nanoid-8.entity';

@Entity('uploads')
@Index('IDX_uploads_related', ['relatedEntityType', 'relatedEntityId'])
@Index('uq_uploads_primary', ['relatedEntityType', 'relatedEntityId'], {
	unique: true,
	where: '"is_primary" = true',
})
export class Upload extends Nanoid8Entity {
	@Column({ name: 'original_name', type: 'varchar', length: 255 })
	originalName!: string;

	@Column({ name: 'stored_name', type: 'varchar', length: 255, unique: true })
	storedName!: string;

	@Column({ name: 'mime_type', type: 'varchar', length: 100 })
	mimeType!: string;

	@Column({ type: 'integer' })
	size!: number;

	@Column({ name: 'url', type: 'varchar', length: 2048 })
	url!: string;

	@Column({ name: 'alt_text', type: 'varchar', length: 255, nullable: true })
	altText!: string | null;

	@Column({ name: 'related_entity_type', type: 'varchar', length: 50, nullable: true })
	relatedEntityType!: string | null;

	@Column({ name: 'related_entity_id', type: 'varchar', length: 36, nullable: true })
	relatedEntityId!: string | null;

	@Column({ name: 'is_primary', default: false })
	isPrimary!: boolean;

	@Column({ name: 'sort_order', type: 'integer', default: 0 })
	sortOrder!: number;

	@CreateDateColumn({ name: 'created_at' })
	createdAt!: Date;
}
