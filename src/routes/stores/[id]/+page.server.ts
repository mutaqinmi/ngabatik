import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { listProducts, getPublicStoreBySlug } from '../../../lib/server/catalog-data';

export const load: PageServerLoad = async ({ params }) => {
	const store = await getPublicStoreBySlug(params.id);
	if (!store) error(404, 'Toko tidak ditemukan');

	return {
		store,
		products: await listProducts({ storeId: store.id })
	};
};
