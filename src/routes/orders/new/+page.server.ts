import { error, fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { db } from '../../../lib/server/db';
import { customerOrders } from '../../../lib/server/db/schema';
import { getProductById } from '../../../lib/server/catalog-data';
import { validateOrderInput } from '../../../lib/server/order-input';

export const load: PageServerLoad = async ({ url }) => {
	const productId = url.searchParams.get('productId');
	if (!productId) redirect(303, '/products');

	const product = await getProductById(productId);
	if (!product) error(404, 'Produk tidak ditemukan');

	const requestedSize = url.searchParams.get('size') ?? '';
	const requestedColor = url.searchParams.get('color') ?? product.color;

	return {
		product,
		selectedSize: product.sizes.includes(requestedSize) ? requestedSize : '',
		selectedColor:
			requestedColor === 'green' || requestedColor === 'blue' ? requestedColor : product.color
	};
};

export const actions: Actions = {
	default: async ({ request }) => {
		const formData = await request.formData();
		const productId = formData.get('productId');
		if (typeof productId !== 'string' || !/^\d+$/.test(productId)) {
			return fail(400, {
				message: 'Produk yang dipilih tidak valid.',
				values: orderFormValues(formData)
			});
		}

		const product = await getProductById(productId);
		if (!product) {
			return fail(400, {
				message: 'Produk yang dipilih tidak tersedia.',
				values: orderFormValues(formData)
			});
		}

		const validated = validateOrderInput(formData, product);
		if ('error' in validated) {
			return fail(400, { message: validated.error, values: orderFormValues(formData) });
		}

		await db.insert(customerOrders).values({
			storeId: Number(product.store.id),
			productId: Number(product.id),
			productName: product.name,
			unitPrice: product.price,
			quantity: validated.value.quantity,
			size: validated.value.size,
			color: validated.value.color,
			customerName: validated.value.customerName,
			customerPhone: validated.value.customerPhone,
			address: validated.value.address,
			city: validated.value.city,
			province: validated.value.province,
			postalCode: validated.value.postalCode,
			notes: validated.value.notes,
			source: 'online',
			status: 'new'
		});

		redirect(303, '/orders/received');
	}
};

function orderFormValues(formData: FormData) {
	const read = (key: string) => {
		const value = formData.get(key);
		return typeof value === 'string' ? value : '';
	};

	return {
		customerName: read('customerName'),
		customerPhone: read('customerPhone'),
		address: read('address'),
		city: read('city'),
		province: read('province'),
		postalCode: read('postalCode'),
		notes: read('notes'),
		quantity: read('quantity'),
		size: read('size'),
		color: read('color')
	};
}
