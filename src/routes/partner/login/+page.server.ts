import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { eq } from 'drizzle-orm';
import { createSession, verifyPassword } from '../../../lib/server/auth';
import { db } from '../../../lib/server/db';
import { partnerUsers } from '../../../lib/server/db/schema';

const unknownUserHash = `scrypt$${'0'.repeat(32)}$${'0'.repeat(128)}`;

export const load: PageServerLoad = ({ locals }) => {
	if (locals.partner) redirect(303, '/partner/products');
};

export const actions: Actions = {
	default: async ({ request, cookies }) => {
		const formData = await request.formData();
		const emailValue = formData.get('email');
		const passwordValue = formData.get('password');
		const email = typeof emailValue === 'string' ? emailValue.trim().toLowerCase() : '';
		const password = typeof passwordValue === 'string' ? passwordValue : '';

		if (!email || email.length > 254 || !password || password.length > 1024) {
			return fail(400, { message: 'Email atau kata sandi tidak valid.', email });
		}

		const [user] = await db
			.select()
			.from(partnerUsers)
			.where(eq(partnerUsers.email, email))
			.limit(1);
		const passwordMatches = await verifyPassword(password, user?.passwordHash ?? unknownUserHash);

		if (!user || !passwordMatches) {
			return fail(400, { message: 'Email atau kata sandi salah.', email });
		}

		await createSession(user.id, cookies, formData.get('remember') === 'on');
		redirect(303, '/partner/products');
	}
};
