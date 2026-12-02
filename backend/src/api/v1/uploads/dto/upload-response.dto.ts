import { ApiProperty } from '@nestjs/swagger';

export class UploadResponseDto {
	@ApiProperty({ example: 'a1b2c3d4' })
	id!: string;

	@ApiProperty({ example: 'product-image.jpg' })
	originalName!: string;

	@ApiProperty({ example: 'a1b2c3d4-e5f6-7890.jpg' })
	storedName!: string;

	@ApiProperty({ example: 'image/jpeg' })
	mimeType!: string;

	@ApiProperty({ example: 102400 })
	size!: number;

	@ApiProperty({ example: '/uploads/images/a1b2c3d4-e5f6-7890.jpg' })
	url!: string;

	@ApiProperty({ example: 'تصویر محصول', nullable: true })
	altText!: string | null;

	@ApiProperty({ example: 'product', nullable: true })
	relatedEntityType!: string | null;

	@ApiProperty({ example: 'abc12345', nullable: true })
	relatedEntityId!: string | null;

	@ApiProperty({ example: true })
	isPrimary!: boolean;

	@ApiProperty({ example: 0 })
	sortOrder!: number;

	@ApiProperty({ example: '2024-01-15T10:30:00.000Z' })
	createdAt!: Date;
}

export class MultipleUploadResponseDto {
	@ApiProperty({ type: [UploadResponseDto] })
	uploads!: UploadResponseDto[];

	@ApiProperty({ example: 'تصاویر با موفقیت آپلود شدند' })
	message!: string;
}

export class DeleteUploadResponseDto {
	@ApiProperty({ example: true })
	deleted!: boolean;

	@ApiProperty({ example: 'تصویر با موفقیت حذف شد' })
	message!: string;
}

export class ReorderUploadsDto {
	@ApiProperty({ example: 'product' })
	relatedEntityType!: string;

	@ApiProperty({ example: 'abc12345' })
	relatedEntityId!: string;

	@ApiProperty({
		type: 'array',
		items: {
			type: 'object',
			properties: {
				uploadId: { type: 'string', example: 'a1b2c3d4' },
				sortOrder: { type: 'number', example: 0 },
			},
		},
	})
	uploads!: { uploadId: string; sortOrder: number }[];
}
