import { randomUUID } from 'node:crypto';
import { mkdir } from 'node:fs/promises';
import { extname, resolve } from 'node:path';
import { diskStorage } from 'multer';

type MulterFile = {
	originalname: string;
	mimetype: string;
	filename: string;
	size: number;
};

const uploadBaseDir = resolve(process.cwd(), 'uploads', 'images');

export const imageStorage = diskStorage({
	destination: (
		req: any,
		file: MulterFile,
		callback: (error: Error | null, destination: string) => void,
	) => {
		mkdir(uploadBaseDir, { recursive: true })
			.then(() => callback(null, uploadBaseDir))
			.catch((error) => callback(error as Error, uploadBaseDir));
	},

	filename: (
		req: any,
		file: MulterFile,
		callback: (error: Error | null, filename: string) => void,
	) => {
		const filename = `${randomUUID()}${extname(file.originalname).toLowerCase()}`;
		callback(null, filename);
	},
});

export const IMAGE_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
export const IMAGE_MAX_SIZE = 5 * 1024 * 1024; // 5 MB

export const getImageMulterConfig = () => ({
	storage: imageStorage,
	limits: { fileSize: IMAGE_MAX_SIZE },
	fileFilter: (
		req: any,
		file: MulterFile,
		callback: (error: Error | null, acceptFile: boolean) => void,
	) => {
		if (!IMAGE_MIME_TYPES.includes(file.mimetype)) {
			return callback(new Error(`فقط فرمت‌های JPEG، PNG، WebP و GIF مجاز هستند`), false);
		}
		callback(null, true);
	},
});
