import { deleteSession, getSession, type Session } from './db.server';
import * as crypto from 'crypto';

export type SessionWithToken = Session & {
	token: string;
};

export function createSession(): SessionWithToken {
	function randomString(): string {
		return crypto.randomBytes(20).toBase64();
	}

	const now = new Date();

	const id = randomString();
	const secret = randomString();
	const secretHash = hashSecret(secret);

	const token = id + '.' + secret;

	const session: SessionWithToken = {
		id,
		secretHash,
		createdAt: Math.floor(now.getTime() / 1000),
		token
	};

	return session;
}

const sessionExpirationTime = 60 * 60 * 24;

export function validateSessionToken(token: string): Session | null {
	const [sessionId, sessionSecret] = token.split('.');
	if (sessionId === undefined || sessionSecret === undefined) {
		return null;
	}

	const session = getSession(sessionId);
	if (session == null) {
		return null;
	}

	if (new Date().getTime() - session.createdAt >= sessionExpirationTime) {
		deleteSession(sessionId);
		return null;
	}

	const tokenSecretHash = hashSecret(sessionSecret);
	try {
		const validSecret = crypto.timingSafeEqual(tokenSecretHash, session.secretHash);
		if (validSecret) {
			return session;
		}
	} catch {}

	return null;
}

function hashSecret(secret: string): Uint8Array {
	return new Uint8Array(Bun.sha(secret).buffer);
}
