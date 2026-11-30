import type { Handle } from '@sveltejs/kit/hooks';
import { deleteSession, findPartnerForSession, SESSION_COOKIE } from './lib/server/auth';

export const handle: Handle = async ({ event, resolve }) => {
	const token = event.cookies.get(SESSION_COOKIE);
	event.locals.partner = token ? await findPartnerForSession(token) : null;

	if (token && !event.locals.partner) {
		await deleteSession(token, event.cookies);
	}

	return resolve(event);
};
