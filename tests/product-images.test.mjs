import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { describe, it } from 'node:test';
import {
	ProductImageValidationError,
	removeProductImage,
	saveProductImage
} from '../src/lib/server/product-images.ts';

await describe('partner product image uploads', async () => {
	await it('stores a valid PNG locally and returns its public URL', async () => {
		const contents = await readFile(
			new URL('../static/assets/figma/product-1.png', import.meta.url)
		);
		const uploaded = await saveProductImage(
			new File([contents], 'product.png', { type: 'image/png' })
		);

		try {
			assert.match(uploaded.url, /^\/uploads\/[0-9a-f-]+\.png$/);
			assert.equal((await stat(uploaded.filePath)).size, contents.length);
		} finally {
			await removeProductImage(uploaded);
		}
	});

	await it('rejects unsupported image types and files larger than 5 MB', async () => {
		const unsupported = new File(['not an image'], 'image.svg', { type: 'image/svg+xml' });
		await assert.rejects(saveProductImage(unsupported), ProductImageValidationError);

		const invalidPng = new File(['not a png'], 'image.png', { type: 'image/png' });
		await assert.rejects(saveProductImage(invalidPng), ProductImageValidationError);

		const oversized = new File([Buffer.alloc(5 * 1024 * 1024 + 1)], 'large.png', {
			type: 'image/png'
		});
		await assert.rejects(saveProductImage(oversized), ProductImageValidationError);
	});
});
