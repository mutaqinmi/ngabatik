import { desc, eq } from 'drizzle-orm';
import { db } from './db';
import { customerOrders } from './db/schema';

export async function listOrdersForStore(storeId: number) {
	return db
		.select()
		.from(customerOrders)
		.where(eq(customerOrders.storeId, storeId))
		.orderBy(desc(customerOrders.createdAt));
}
