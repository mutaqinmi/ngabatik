import { index, integer, pgTable, serial, text, timestamp, uniqueIndex } from 'drizzle-orm/pg-core';

export const task = pgTable('task', {
	id: serial('id').primaryKey(),
	title: text('title').notNull(),
	priority: integer('priority').notNull().default(1)
});

export const partnerUsers = pgTable('partner_users', {
	id: serial('id').primaryKey(),
	name: text('name').notNull(),
	email: text('email').notNull().unique(),
	passwordHash: text('password_hash').notNull(),
	createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
});

export const stores = pgTable('stores', {
	id: serial('id').primaryKey(),
	ownerId: integer('owner_id')
		.notNull()
		.unique()
		.references(() => partnerUsers.id, { onDelete: 'cascade' }),
	name: text('name').notNull(),
	slug: text('slug').notNull().unique(),
	description: text('description').notNull().default(''),
	address: text('address').notNull().default(''),
	phone: text('phone').notNull().default(''),
	createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
	updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow()
});

export const sessions = pgTable(
	'sessions',
	{
		tokenHash: text('token_hash').primaryKey(),
		userId: integer('user_id')
			.notNull()
			.references(() => partnerUsers.id, { onDelete: 'cascade' }),
		expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
		createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
	},
	(table) => [
		index('sessions_user_id_idx').on(table.userId),
		index('sessions_expiry_idx').on(table.expiresAt)
	]
);

export const catalogs = pgTable(
	'catalogs',
	{
		id: serial('id').primaryKey(),
		storeId: integer('store_id')
			.notNull()
			.references(() => stores.id, { onDelete: 'cascade' }),
		name: text('name').notNull(),
		slug: text('slug').notNull(),
		description: text('description').notNull().default(''),
		createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
		updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow()
	},
	(table) => [
		uniqueIndex('catalogs_store_slug_idx').on(table.storeId, table.slug),
		index('catalogs_store_id_idx').on(table.storeId)
	]
);

export const products = pgTable(
	'products',
	{
		id: serial('id').primaryKey(),
		storeId: integer('store_id')
			.notNull()
			.references(() => stores.id, { onDelete: 'cascade' }),
		catalogId: integer('catalog_id').references(() => catalogs.id, { onDelete: 'set null' }),
		name: text('name').notNull(),
		imageUrl: text('image_url').notNull().default('/assets/figma/product-1.png'),
		price: integer('price').notNull(),
		color: text('color').notNull().default('blue'),
		sizes: text('sizes').array().notNull().default([]),
		category: text('category').notNull(),
		pattern: text('pattern').notNull().default('Batik Tasikmalaya'),
		description: text('description').notNull().default(''),
		createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
		updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow()
	},
	(table) => [
		index('products_store_id_idx').on(table.storeId),
		index('products_catalog_id_idx').on(table.catalogId),
		index('products_created_at_idx').on(table.createdAt)
	]
);
