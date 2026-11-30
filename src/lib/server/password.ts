import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto';

function deriveKey(password: string, salt: Buffer): Promise<Buffer> {
	return new Promise((resolve, reject) => {
		scryptCallback(password, salt, 64, (error, derivedKey) => {
			if (error) {
				reject(error);
				return;
			}

			resolve(derivedKey);
		});
	});
}

export async function hashPassword(password: string): Promise<string> {
	const salt = randomBytes(16);
	const key = await deriveKey(password, salt);
	return `scrypt$${salt.toString('hex')}$${key.toString('hex')}`;
}

export async function verifyPassword(password: string, storedHash: string): Promise<boolean> {
	const [scheme, saltHex, keyHex, ...extra] = storedHash.split('$');
	if (scheme !== 'scrypt' || extra.length > 0 || !saltHex || !keyHex) return false;
	if (!/^[\da-f]{32}$/i.test(saltHex) || !/^[\da-f]{128}$/i.test(keyHex)) return false;

	const expectedKey = Buffer.from(keyHex, 'hex');
	const actualKey = await deriveKey(password, Buffer.from(saltHex, 'hex'));
	return timingSafeEqual(expectedKey, actualKey);
}
