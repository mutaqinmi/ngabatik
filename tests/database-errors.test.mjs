import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { isUniqueViolation } from '../src/lib/server/db/errors.ts';

await describe('database error classification', async () => {
	await it('recognizes unique violations wrapped by Drizzle', () => {
		const error = new Error('Query failed', { cause: { code: '23505' } });

		assert.equal(isUniqueViolation(error), true);
	});

	await it('does not classify unrelated or cyclic errors as unique violations', () => {
		const error = new Error('Connection failed');
		error.cause = error;

		assert.equal(isUniqueViolation(error), false);
		assert.equal(isUniqueViolation({ code: '08006' }), false);
	});
});
