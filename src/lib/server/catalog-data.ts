import { and, arrayContains, count, desc, eq, ilike, lte, type SQL } from 'drizzle-orm';
import type { BatikProduct } from '../data/products';
import { db } from './db';
import { catalogs, products, stores } from './db/schema';

export type ProductFilters = {
	search?: string;
	color?: 'blue' | 'green';
	size?: string;
	maxPrice?: number;
	storeId?: number;
	catalogId?: number;
	productId?: number;
};

export async function listProducts(filters: ProductFilters = {}): Promise<BatikProduct[]> {
	const conditions: SQL[] = [];

	if (filters.search) conditions.push(ilike(products.name, `%${filters.search}%`));
	if (filters.color) conditions.push(eq(products.color, filters.color));
	if (filters.size) conditions.push(arrayContains(products.sizes, [filters.size]));
	if (filters.maxPrice !== undefined) conditions.push(lte(products.price, filters.maxPrice));
	if (filters.storeId !== undefined) conditions.push(eq(products.storeId, filters.storeId));
	if (filters.catalogId !== undefined) conditions.push(eq(products.catalogId, filters.catalogId));
	if (filters.productId !== undefined) conditions.push(eq(products.id, filters.productId));

	const rows = await db
		.select({
			id: products.id,
			name: products.name,
			image: products.imageUrl,
			price: products.price,
			color: products.color,
			sizes: products.sizes,
			category: products.category,
			pattern: products.pattern,
			description: products.description,
			storeId: stores.id,
			storeName: stores.name,
			storeSlug: stores.slug,
			storeAddress: stores.address,
			storePhone: stores.phone,
			catalogId: catalogs.id,
			catalogName: catalogs.name,
			catalogSlug: catalogs.slug
		})
		.from(products)
		.innerJoin(stores, eq(products.storeId, stores.id))
		.leftJoin(catalogs, eq(products.catalogId, catalogs.id))
		.where(conditions.length ? and(...conditions) : undefined)
		.orderBy(desc(products.createdAt));

	return rows.map((row) => ({
		id: String(row.id),
		name: row.name,
		image: row.image,
		price: row.price,
		color: row.color === 'green' ? 'green' : 'blue',
		sizes: row.sizes,
		category: row.category,
		pattern: row.pattern,
		description: row.description,
		store: {
			id: String(row.storeId),
			name: row.storeName,
			slug: row.storeSlug,
			address: row.storeAddress,
			phone: row.storePhone
		},
		catalog:
			row.catalogId && row.catalogName && row.catalogSlug
				? {
						id: String(row.catalogId),
						name: row.catalogName,
						slug: row.catalogSlug
					}
				: null
	}));
}

export async function getProductById(id: string): Promise<BatikProduct | null> {
	if (!/^\d+$/.test(id)) return null;
	const productId = Number(id);
	if (!Number.isSafeInteger(productId) || productId < 1) return null;
	const [product] = await listProducts({ productId });
	return product ?? null;
}

export async function listStoreCatalogs(storeId: number) {
	const rows = await db
		.select({
			id: catalogs.id,
			name: catalogs.name,
			slug: catalogs.slug,
			description: catalogs.description,
			productCount: count(products.id)
		})
		.from(catalogs)
		.leftJoin(products, eq(products.catalogId, catalogs.id))
		.where(eq(catalogs.storeId, storeId))
		.groupBy(catalogs.id)
		.orderBy(desc(catalogs.createdAt));

	return rows.map((row) => ({ ...row, id: String(row.id) }));
}

export async function getCatalogBySlug(storeId: number, slug: string) {
	if (!/^[a-z0-9-]+$/.test(slug)) return null;
	const [catalog] = await db
		.select()
		.from(catalogs)
		.where(and(eq(catalogs.storeId, storeId), eq(catalogs.slug, slug)))
		.limit(1);
	return catalog ?? null;
}

export async function getPublicStoreBySlug(slug: string) {
	const [store] = await db
		.select({
			id: stores.id,
			name: stores.name,
			slug: stores.slug,
			description: stores.description,
			address: stores.address,
			phone: stores.phone
		})
		.from(stores)
		.where(eq(stores.slug, slug))
		.limit(1);

	return store ?? null;
}
