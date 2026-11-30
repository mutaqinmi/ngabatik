import { randomUUID } from 'node:crypto';
import { mkdir, unlink, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const maxImageSize = 5 * 1024 * 1024;
const formats = new Map<string, { extension: string; matches: (image: Buffer) => boolean }>([
	[
		'image/jpeg',
		{
			extension: 'jpg',
			matches: (image) =>
				image.length >= 3 && image[0] === 0xff && image[1] === 0xd8 && image[2] === 0xff
		}
	],
	[
		'image/png',
		{
			extension: 'png',
			matches: (image) =>
				image.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
		}
	],
	[
		'image/webp',
		{
			extension: 'webp',
			matches: (image) =>
				image.length >= 12 &&
				image.subarray(0, 4).toString('ascii') === 'RIFF' &&
				image.subarray(8, 12).toString('ascii') === 'WEBP'
		}
	]
]);

export class ProductImageValidationError extends Error {}

export type SavedProductImage = {
	url: string;
	filePath: string;
};

export async function saveProductImage(file: File): Promise<SavedProductImage> {
	if (file.size === 0) throw new ProductImageValidationError('Pilih foto produk.');
	if (file.size > maxImageSize) {
		throw new ProductImageValidationError('Ukuran foto maksimal 5 MB.');
	}

	const format = formats.get(file.type);
	if (!format) {
		throw new ProductImageValidationError('Format foto harus berupa JPG, PNG, atau WebP.');
	}

	const image = Buffer.from(await file.arrayBuffer());
	if (image.length !== file.size || !format.matches(image)) {
		throw new ProductImageValidationError('File yang dipilih bukan gambar yang valid.');
	}

	const fileName = `${randomUUID()}.${format.extension}`;
	const directory = join(process.cwd(), 'static', 'uploads');
	const filePath = join(directory, fileName);
	await mkdir(directory, { recursive: true });
	await writeFile(filePath, image, { flag: 'wx' });

	return { url: `/uploads/${fileName}`, filePath };
}

export async function removeProductImage(image: SavedProductImage): Promise<void> {
	await unlink(image.filePath);
}
