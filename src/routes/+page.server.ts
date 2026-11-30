import type { PageServerLoad } from './$types';
import { listProducts } from '../lib/server/catalog-data';

export const load: PageServerLoad = async () => ({
	products: (await listProducts()).slice(0, 5)
});
