import { describe, it, expect } from 'vitest';
import { hashPassword, verifyPassword, signAccessToken, verifyAccessToken } from './index.js';

describe('auth', () => {
  it('hashes and verifies passwords with Argon2id', async () => {
    const hash = await hashPassword('StrongPass123');
    expect(hash).toContain('$argon2id$');
    expect(await verifyPassword(hash, 'StrongPass123')).toBe(true);
    expect(await verifyPassword(hash, 'WrongPass')).toBe(false);
  });

  it('signs and verifies access tokens', async () => {
    const secret = 'test-secret-key-at-least-32-characters';
    const token = await signAccessToken(
      { sub: 'user-1', email: 'test@passthemic.in', roles: ['READER'], sessionId: 'sess-1' },
      secret,
    );
    const decoded = await verifyAccessToken(token, secret);
    expect(decoded.sub).toBe('user-1');
    expect(decoded.roles).toEqual(['READER']);
  });
});
