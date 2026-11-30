import type { PageServerLoad } from './$types';
import { listProducts } from '../../lib/server/catalog-data';

export const load: PageServerLoad = async ({ url }) => ({
	initialQuery: url.searchParams.get('q') ?? '',
	products: await listProducts()
});
