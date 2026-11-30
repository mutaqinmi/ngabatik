import { randomBytes } from 'node:crypto';
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { createSession, hashPassword } from '../../../lib/server/auth';
import { db } from '../../../lib/server/db';
import { isUniqueViolation } from '../../../lib/server/db/errors';
import { partnerUsers, stores } from '../../../lib/server/db/schema';

export const load: PageServerLoad = ({ locals }) => {
	if (locals.partner) redirect(303, '/partner/products');
};

function textValue(formData: FormData, key: string): string {
	const value = formData.get(key);
	return typeof value === 'string' ? value.trim() : '';
}

function createStoreSlug(name: string): string {
	const base = name
		.normalize('NFKD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');

	return `${base || 'toko'}-${randomBytes(3).toString('hex')}`;
}

export const actions: Actions = {
	default: async ({ request, cookies }) => {
		const formData = await request.formData();
		const name = textValue(formData, 'name');
		const email = textValue(formData, 'email').toLowerCase();
		const passwordValue = formData.get('password');
		const password = typeof passwordValue === 'string' ? passwordValue : '';
		const storeName = textValue(formData, 'storeName');
		const address = textValue(formData, 'address');
		const phone = textValue(formData, 'phone');

		if (!name || name.length > 100 || !storeName || storeName.length > 120) {
			return fail(400, {
				message: 'Nama mitra dan nama toko wajib diisi.',
				name,
				email,
				storeName
			});
		}
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
			return fail(400, { message: 'Masukkan alamat email yang valid.', name, email, storeName });
		}
		if (password.length < 10 || password.length > 1024) {
			return fail(400, {
				message: 'Kata sandi harus terdiri dari 10 hingga 1024 karakter.',
				name,
				email,
				storeName
			});
		}
		if (address.length > 300 || phone.length > 40) {
			return fail(400, {
				message: 'Alamat atau nomor kontak terlalu panjang.',
				name,
				email,
				storeName
			});
		}

		const passwordHash = await hashPassword(password);
		let partner: { id: number };

		try {
			partner = await db.transaction(async (tx) => {
				const [user] = await tx
					.insert(partnerUsers)
					.values({ name, email, passwordHash })
					.returning({ id: partnerUsers.id });

				if (!user) throw new Error('Failed to create partner account');

				await tx.insert(stores).values({
					ownerId: user.id,
					name: storeName,
					slug: createStoreSlug(storeName),
					address,
					phone
				});

				return user;
			});
		} catch (error) {
			if (isUniqueViolation(error)) {
				return fail(409, { message: 'Email tersebut sudah terdaftar.', name, email, storeName });
			}
			throw error;
		}

		await createSession(partner.id, cookies, false);
		redirect(303, '/partner/products');
	}
};
