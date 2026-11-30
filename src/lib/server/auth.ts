import { createHash, randomBytes } from 'node:crypto';
import { dev } from '$app/env';
import type { Cookies } from '@sveltejs/kit';
import { and, eq, gt } from 'drizzle-orm';
import { db } from './db';
import { partnerUsers, sessions, stores } from './db/schema';
import { hashPassword, verifyPassword } from './password';

export const SESSION_COOKIE = 'ngabatik_session';
const sessionDuration = 60 * 60 * 24;
const rememberedSessionDuration = sessionDuration * 30;

export { hashPassword, verifyPassword };

function hashSessionToken(token: string): string {
	return createHash('sha256').update(token).digest('hex');
}

export async function createSession(userId: number, cookies: Cookies, remember: boolean) {
	const token = randomBytes(32).toString('hex');
	const maxAge = remember ? rememberedSessionDuration : sessionDuration;
	const expiresAt = new Date(Date.now() + maxAge * 1000);

	await db.insert(sessions).values({
		tokenHash: hashSessionToken(token),
		userId,
		expiresAt
	});

	cookies.set(SESSION_COOKIE, token, {
		path: '/',
		httpOnly: true,
		secure: !dev,
		sameSite: 'lax',
		maxAge
	});
}

export async function findPartnerForSession(token: string) {
	const rows = await db
		.select({
			id: partnerUsers.id,
			name: partnerUsers.name,
			email: partnerUsers.email,
			storeId: stores.id,
			storeName: stores.name,
			storeSlug: stores.slug,
			storeDescription: stores.description,
			storeAddress: stores.address,
			storePhone: stores.phone
		})
		.from(sessions)
		.innerJoin(partnerUsers, eq(sessions.userId, partnerUsers.id))
		.innerJoin(stores, eq(stores.ownerId, partnerUsers.id))
		.where(and(eq(sessions.tokenHash, hashSessionToken(token)), gt(sessions.expiresAt, new Date())))
		.limit(1);

	return rows[0] ?? null;
}

export async function deleteSession(token: string | undefined, cookies: Cookies) {
	if (token) {
		await db.delete(sessions).where(eq(sessions.tokenHash, hashSessionToken(token)));
	}

	cookies.delete(SESSION_COOKIE, { path: '/' });
}
