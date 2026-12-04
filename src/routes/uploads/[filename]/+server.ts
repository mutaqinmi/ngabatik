import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const imageTypes = {
	jpg: 'image/jpeg',
	png: 'image/png',
	webp: 'image/webp'
} as const;

function isImageExtension(extension: string): extension is keyof typeof imageTypes {
	return Object.hasOwn(imageTypes, extension);
}

export const GET: RequestHandler = async ({ params }) => {
	const { filename } = params;
	const match = /^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\.([a-z]+)$/.exec(
		filename
	);
	if (!match || !isImageExtension(match[2])) error(404, 'Foto produk tidak ditemukan');

	try {
		const image = await readFile(join(process.cwd(), 'static', 'uploads', filename));
		return new Response(image, {
			headers: {
				'content-type': imageTypes[match[2]],
				'cache-control': 'public, max-age=31536000, immutable',
				'x-content-type-options': 'nosniff'
			}
		});
	} catch (cause) {
		if (cause instanceof Error && 'code' in cause && cause.code === 'ENOENT') {
			error(404, 'Foto produk tidak ditemukan');
		}
		throw cause;
	}
};
