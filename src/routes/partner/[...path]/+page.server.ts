import { randomBytes } from 'node:crypto';
import { error, fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { and, eq } from 'drizzle-orm';
import { deleteSession, SESSION_COOKIE } from '../../../lib/server/auth';
import {
	listProducts,
	listStoreCatalogs,
	getCatalogBySlug
} from '../../../lib/server/catalog-data';
import { db } from '../../../lib/server/db';
import {
	catalogs,
	customerOrders,
	orderStatus,
	products,
	stores
} from '../../../lib/server/db/schema';
import { listOrdersForStore } from '../../../lib/server/order-data';
import { validateOrderInput } from '../../../lib/server/order-input';
import {
	ProductImageValidationError,
	removeProductImage,
	saveProductImage,
	type SavedProductImage
} from '../../../lib/server/product-images';

const allowedSizes = new Set(['S', 'M', 'L', 'XL', 'XXL', 'XXXL']);
const defaultProductCategory = 'Batik Pria';
const defaultProductColor = 'blue';
type OrderStatus = (typeof orderStatus.enumValues)[number];

function isOrderStatus(value: string): value is OrderStatus {
	return orderStatus.enumValues.some((status) => status === value);
}

function requirePartner(locals: App.Locals) {
	if (!locals.partner) redirect(303, '/partner/login');
	return locals.partner;
}

function textValue(formData: FormData, key: string): string {
	const value = formData.get(key);
	return typeof value === 'string' ? value.trim() : '';
}

function orderFormValues(formData: FormData) {
	return {
		productId: textValue(formData, 'productId'),
		customerName: textValue(formData, 'customerName'),
		customerPhone: textValue(formData, 'customerPhone'),
		address: textValue(formData, 'address'),
		city: textValue(formData, 'city'),
		province: textValue(formData, 'province'),
		postalCode: textValue(formData, 'postalCode'),
		notes: textValue(formData, 'notes'),
		quantity: textValue(formData, 'quantity'),
		size: textValue(formData, 'size'),
		color: textValue(formData, 'color')
	};
}

function slugify(name: string): string {
	const base = name
		.normalize('NFKD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');

	return `${base || 'koleksi'}-${randomBytes(3).toString('hex')}`;
}

async function saveFormImage(value: FormDataEntryValue | null) {
	if (!(value instanceof File)) {
		return { error: 'Pilih foto produk.' } as const;
	}
	try {
		return { image: await saveProductImage(value) } as const;
	} catch (cause) {
		if (cause instanceof ProductImageValidationError) {
			return { error: cause.message } as const;
		}
		throw cause;
	}
}

async function removeImageAndRethrow(image: SavedProductImage, cause: unknown): Promise<never> {
	try {
		await removeProductImage(image);
	} catch (cleanupError) {
		throw new AggregateError(
			[cause],
			'Product operation failed and its uploaded image could not be removed.',
			{ cause: cleanupError }
		);
	}
	throw cause;
}

function validateProduct(formData: FormData, useDefaults = false) {
	const name = textValue(formData, 'name');
	const description = textValue(formData, 'description');
	const pattern = textValue(formData, 'pattern') || 'Batik Tasikmalaya';
	const category = textValue(formData, 'category') || (useDefaults ? defaultProductCategory : '');
	const color = textValue(formData, 'color') || (useDefaults ? defaultProductColor : '');
	const priceText = textValue(formData, 'price');
	const sizes = formData
		.getAll('sizes')
		.filter((value): value is string => typeof value === 'string' && allowedSizes.has(value));
	const price = Number(priceText);

	if (!name || name.length > 160 || description.length > 3000 || pattern.length > 120) {
		return { error: 'Nama, deskripsi, atau motif produk tidak valid.' } as const;
	}
	if (!Number.isSafeInteger(price) || price < 1 || price > 2_000_000_000) {
		return { error: 'Harga harus berupa bilangan bulat yang valid.' } as const;
	}
	if (!['Batik Pria', 'Batik Wanita', 'Aksesori'].includes(category)) {
		return { error: 'Pilih kategori produk yang tersedia.' } as const;
	}
	if (!['blue', 'green'].includes(color) || sizes.length === 0) {
		return { error: 'Warna atau ukuran produk tidak valid.' } as const;
	}

	return {
		value: {
			name,
			description,
			pattern,
			category,
			color,
			price,
			sizes: [...new Set(sizes)]
		}
	};
}

export const load: PageServerLoad = async ({ locals, params }) => {
	const partner = requirePartner(locals);
	const path = params.path ?? 'products';
	const validPath =
		[
			'products',
			'catalog',
			'store',
			'products/new',
			'catalog/new',
			'orders',
			'orders/new'
		].includes(path) ||
		/^products\/\d+$/.test(path) ||
		/^catalog\/(?:edit\/)?[a-z0-9-]+$/.test(path);
	if (!validPath) error(404, 'Halaman mitra tidak ditemukan');

	const [storeCatalogs, storeProducts] = await Promise.all([
		listStoreCatalogs(partner.storeId),
		listProducts({ storeId: partner.storeId })
	]);
	const storeOrders = path === 'orders' ? await listOrdersForStore(partner.storeId) : [];

	let activeCatalog = null;
	let editingProduct = null;
	let catalogSlug: string | undefined;
	let productId: string | undefined;

	if (path.startsWith('catalog/edit/')) {
		catalogSlug = path.slice('catalog/edit/'.length);
	} else if (path.startsWith('catalog/') && path !== 'catalog/new') {
		catalogSlug = path.slice('catalog/'.length);
	}

	if (catalogSlug) {
		activeCatalog = await getCatalogBySlug(partner.storeId, catalogSlug);
		if (!activeCatalog) error(404, 'Katalog tidak ditemukan');
	}

	if (path.startsWith('products/') && path !== 'products/new') {
		productId = path.slice('products/'.length);
		editingProduct = storeProducts.find((product) => product.id === productId) ?? null;
		if (!editingProduct) error(404, 'Produk tidak ditemukan');
	}

	return {
		path,
		partner,
		store: {
			name: partner.storeName,
			description: partner.storeDescription,
			address: partner.storeAddress,
			phone: partner.storePhone
		},
		products: storeProducts,
		catalogs: storeCatalogs,
		orders: storeOrders,
		activeCatalog,
		editingProduct
	};
};

export const actions: Actions = {
	logout: async ({ locals, cookies }) => {
		requirePartner(locals);
		await deleteSession(cookies.get(SESSION_COOKIE), cookies);
		redirect(303, '/partner/login');
	},

	createCatalog: async ({ locals, request }) => {
		const partner = requirePartner(locals);
		const formData = await request.formData();
		const name = textValue(formData, 'name');
		const description = textValue(formData, 'description');

		if (!name || name.length > 120 || description.length > 2000) {
			return fail(400, {
				message: 'Nama katalog wajib diisi dan deskripsi maksimal 2000 karakter.'
			});
		}

		const [catalog] = await db
			.insert(catalogs)
			.values({ storeId: partner.storeId, name, slug: slugify(name), description })
			.returning({ slug: catalogs.slug });

		if (!catalog) error(500, 'Katalog gagal dibuat');
		redirect(303, `/partner/catalog/${catalog.slug}`);
	},

	updateCatalog: async ({ locals, params, request }) => {
		const partner = requirePartner(locals);
		const slug = params.path?.slice('catalog/edit/'.length);
		if (!slug) error(404, 'Katalog tidak ditemukan');
		const catalog = await getCatalogBySlug(partner.storeId, slug);
		if (!catalog) error(404, 'Katalog tidak ditemukan');

		const formData = await request.formData();
		const name = textValue(formData, 'name');
		const description = textValue(formData, 'description');

		if (!name || name.length > 120 || description.length > 2000) {
			return fail(400, {
				message: 'Nama katalog wajib diisi dan deskripsi maksimal 2000 karakter.'
			});
		}

		await db
			.update(catalogs)
			.set({ name, description, updatedAt: new Date() })
			.where(and(eq(catalogs.id, catalog.id), eq(catalogs.storeId, partner.storeId)));

		return { message: 'Katalog berhasil diperbarui.' };
	},

	createProduct: async ({ locals, request }) => {
		const partner = requirePartner(locals);
		const formData = await request.formData();
		const validated = validateProduct(formData, true);
		if ('error' in validated) return fail(400, { message: validated.error });

		const catalogIdText = textValue(formData, 'catalogId');
		const catalogId = catalogIdText ? Number(catalogIdText) : null;
		if (catalogIdText && (!Number.isSafeInteger(catalogId) || !catalogId)) {
			return fail(400, { message: 'Katalog yang dipilih tidak valid.' });
		}

		let category = validated.value.category;
		if (catalogId !== null) {
			const [catalog] = await db
				.select({ id: catalogs.id, name: catalogs.name })
				.from(catalogs)
				.where(and(eq(catalogs.id, catalogId), eq(catalogs.storeId, partner.storeId)))
				.limit(1);
			if (!catalog) return fail(400, { message: 'Katalog yang dipilih tidak ditemukan.' });
			category = catalog.name;
		}

		const savedImage = await saveFormImage(formData.get('image'));
		if ('error' in savedImage) return fail(400, { message: savedImage.error });

		let product: { id: number } | undefined;
		try {
			[product] = await db
				.insert(products)
				.values({
					...validated.value,
					category,
					imageUrl: savedImage.image.url,
					storeId: partner.storeId,
					catalogId
				})
				.returning({ id: products.id });
		} catch (cause) {
			return await removeImageAndRethrow(savedImage.image, cause);
		}

		if (!product) {
			await removeProductImage(savedImage.image);
			error(500, 'Produk gagal dibuat');
		}
		redirect(303, '/partner/products');
	},

	updateProduct: async ({ locals, request }) => {
		const partner = requirePartner(locals);
		const formData = await request.formData();
		const id = Number(textValue(formData, 'id'));
		if (!Number.isSafeInteger(id) || id < 1) return fail(400, { message: 'Produk tidak valid.' });

		const [existingProduct] = await db
			.select({ imageUrl: products.imageUrl })
			.from(products)
			.where(and(eq(products.id, id), eq(products.storeId, partner.storeId)))
			.limit(1);
		if (!existingProduct) error(404, 'Produk tidak ditemukan');

		const validated = validateProduct(formData);
		if ('error' in validated) return fail(400, { message: validated.error });

		const catalogIdText = textValue(formData, 'catalogId');
		const catalogId = catalogIdText ? Number(catalogIdText) : null;
		if (catalogIdText && (!Number.isSafeInteger(catalogId) || !catalogId)) {
			return fail(400, { message: 'Katalog yang dipilih tidak valid.' });
		}

		let category = validated.value.category;
		if (catalogId !== null) {
			const [catalog] = await db
				.select({ id: catalogs.id, name: catalogs.name })
				.from(catalogs)
				.where(and(eq(catalogs.id, catalogId), eq(catalogs.storeId, partner.storeId)))
				.limit(1);
			if (!catalog) return fail(400, { message: 'Katalog yang dipilih tidak ditemukan.' });
			category = catalog.name;
		}

		const imageValue = formData.get('image');
		let uploadedImage: SavedProductImage | null = null;
		if (imageValue instanceof File && imageValue.size > 0) {
			const savedImage = await saveFormImage(imageValue);
			if ('error' in savedImage) return fail(400, { message: savedImage.error });
			uploadedImage = savedImage.image;
		} else if (imageValue !== null && !(imageValue instanceof File)) {
			return fail(400, { message: 'Foto produk tidak valid.' });
		}

		let updated: { id: number } | undefined;
		try {
			[updated] = await db
				.update(products)
				.set({
					...validated.value,
					category,
					catalogId,
					imageUrl: uploadedImage?.url ?? existingProduct.imageUrl,
					updatedAt: new Date()
				})
				.where(and(eq(products.id, id), eq(products.storeId, partner.storeId)))
				.returning({ id: products.id });
		} catch (cause) {
			if (uploadedImage) return await removeImageAndRethrow(uploadedImage, cause);
			throw cause;
		}

		if (!updated) {
			if (uploadedImage) await removeProductImage(uploadedImage);
			error(404, 'Produk tidak ditemukan');
		}
		return { message: 'Produk berhasil diperbarui.' };
	},

	deleteProduct: async ({ locals, request }) => {
		const partner = requirePartner(locals);
		const formData = await request.formData();
		const id = Number(textValue(formData, 'id'));
		if (!Number.isSafeInteger(id) || id < 1) return fail(400, { message: 'Produk tidak valid.' });

		const [deleted] = await db
			.delete(products)
			.where(and(eq(products.id, id), eq(products.storeId, partner.storeId)))
			.returning({ id: products.id });

		if (!deleted) error(404, 'Produk tidak ditemukan');
		redirect(303, '/partner/products');
	},

	createOfflineOrder: async ({ locals, request }) => {
		const partner = requirePartner(locals);
		const formData = await request.formData();
		const productId = textValue(formData, 'productId');
		const values = orderFormValues(formData);
		const numericProductId = Number(productId);
		if (
			!/^\d+$/.test(productId) ||
			!Number.isSafeInteger(numericProductId) ||
			numericProductId < 1
		) {
			return fail(400, { message: 'Pilih produk yang valid.', values });
		}

		const [product] = await db
			.select({
				id: products.id,
				name: products.name,
				price: products.price,
				color: products.color,
				sizes: products.sizes
			})
			.from(products)
			.where(and(eq(products.id, numericProductId), eq(products.storeId, partner.storeId)))
			.limit(1);
		if (!product) {
			return fail(400, { message: 'Produk tidak ditemukan di toko Anda.', values });
		}

		const validated = validateOrderInput(formData, {
			id: String(product.id),
			sizes: product.sizes,
			color: product.color === 'green' ? 'green' : 'blue'
		});
		if ('error' in validated) return fail(400, { message: validated.error, values });

		await db.insert(customerOrders).values({
			storeId: partner.storeId,
			productId: product.id,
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
			source: 'offline',
			status: 'confirmed'
		});

		redirect(303, '/partner/orders');
	},

	updateOrderStatus: async ({ locals, request }) => {
		const partner = requirePartner(locals);
		const formData = await request.formData();
		const id = Number(textValue(formData, 'id'));
		const status = textValue(formData, 'status');
		if (!Number.isSafeInteger(id) || id < 1 || !isOrderStatus(status)) {
			return fail(400, { message: 'Status atau pesanan tidak valid.' });
		}

		const [updatedOrder] = await db
			.update(customerOrders)
			.set({ status, updatedAt: new Date() })
			.where(and(eq(customerOrders.id, id), eq(customerOrders.storeId, partner.storeId)))
			.returning({ id: customerOrders.id });
		if (!updatedOrder) error(404, 'Pesanan tidak ditemukan');

		return { message: 'Status pesanan berhasil diperbarui.' };
	},

	updateStore: async ({ locals, request }) => {
		const partner = requirePartner(locals);
		const formData = await request.formData();
		const name = textValue(formData, 'name');
		const description = textValue(formData, 'description');
		const address = textValue(formData, 'address');
		const phone = textValue(formData, 'phone');

		if (!name || name.length > 120 || description.length > 2000) {
			return fail(400, { message: 'Nama toko wajib diisi dan deskripsi maksimal 2000 karakter.' });
		}
		if (address.length > 300 || phone.length > 40) {
			return fail(400, { message: 'Alamat atau nomor kontak terlalu panjang.' });
		}

		await db
			.update(stores)
			.set({ name, description, address, phone, updatedAt: new Date() })
			.where(eq(stores.id, partner.storeId));

		return { message: 'Profil toko berhasil diperbarui.' };
	}
};
