import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { validateOrderInput } from '../src/lib/server/order-input.ts';

const product = { id: '42', sizes: ['S', 'M', 'L'], color: 'blue' };

function validForm(overrides = {}) {
	const values = {
		productId: '42',
		customerName: 'Ayu Batik',
		customerPhone: '+62 812-3456-7890',
		address: 'Jl. Batik No. 12',
		city: 'Tasikmalaya',
		province: 'Jawa Barat',
		postalCode: '46115',
		notes: 'Tolong hubungi sebelum dikirim',
		quantity: '2',
		size: 'M',
		color: 'green',
		...overrides
	};
	const formData = new FormData();
	for (const [key, value] of Object.entries(values)) formData.set(key, value);
	return formData;
}

await describe('order input validation', async () => {
	await it('accepts a complete order and normalizes text fields', () => {
		const result = validateOrderInput(validForm({ customerName: ' Ayu Batik ' }), product);
		assert.deepEqual(result, {
			value: {
				customerName: 'Ayu Batik',
				customerPhone: '+62 812-3456-7890',
				address: 'Jl. Batik No. 12',
				city: 'Tasikmalaya',
				province: 'Jawa Barat',
				postalCode: '46115',
				notes: 'Tolong hubungi sebelum dikirim',
				quantity: 2,
				size: 'M',
				color: 'green'
			}
		});
	});

	await it('rejects mismatched products, unavailable sizes, and invalid quantities', () => {
		assert.deepEqual(validateOrderInput(validForm({ productId: '99' }), product), {
			error: 'Produk yang dipilih tidak valid.'
		});
		assert.deepEqual(validateOrderInput(validForm({ size: 'XXL' }), product), {
			error: 'Pilih ukuran produk yang tersedia.'
		});
		assert.deepEqual(validateOrderInput(validForm({ quantity: '0' }), product), {
			error: 'Jumlah pesanan harus antara 1 dan 99.'
		});
	});

	await it('requires contact details and a delivery address', () => {
		assert.deepEqual(validateOrderInput(validForm({ customerPhone: '12345' }), product), {
			error: 'Masukkan nomor telepon aktif yang valid.'
		});
		assert.deepEqual(validateOrderInput(validForm({ city: '' }), product), {
			error: 'Alamat, kota/kabupaten, dan provinsi wajib diisi.'
		});
	});
});
