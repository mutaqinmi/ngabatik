import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { hashPassword, verifyPassword } from '../src/lib/server/password.ts';

await describe('partner password hashing', async () => {
	await it('stores a salted hash and verifies the original password', async () => {
		const firstHash = await hashPassword('a-long-partner-password');
		const secondHash = await hashPassword('a-long-partner-password');

		assert.notEqual(firstHash, secondHash);
		assert.equal(await verifyPassword('a-long-partner-password', firstHash), true);
		assert.equal(await verifyPassword('another-password', firstHash), false);
	});

	await it('rejects malformed stored hashes', async () => {
		assert.equal(await verifyPassword('password', 'not-a-hash'), false);
	});
});
