import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { getProductById, listProducts } from '../../../lib/server/catalog-data';

export const load: PageServerLoad = async ({ params }) => {
	const product = await getProductById(params.id);
	if (!product) error(404, 'Produk tidak ditemukan');

	const relatedProducts = product.catalog
		? await listProducts({ catalogId: Number(product.catalog.id) })
		: await listProducts({ storeId: Number(product.store.id) });

	return {
		product,
		recommendations: relatedProducts.filter((item) => item.id !== product.id).slice(0, 4)
	};
};
