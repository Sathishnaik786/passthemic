import { describe, it, expect } from 'vitest';
import { signAccessToken } from '@passthemic/auth';
import { buildServer } from './server.js';
import { config } from './config.js';

describe('backend server & RBAC', () => {
  it('returns 200 on /health', async () => {
    const app = await buildServer();
    const res = await app.inject({ method: 'GET', url: '/health' });
    expect(res.statusCode).toBe(200);
    expect(res.json().status).toBe('ok');
    await app.close();
  });

  it('rejects unauthenticated protected routes with 401', async () => {
    const app = await buildServer();
    for (const [method, url] of [
      ['GET', '/api/v1/auth/me'],
      ['GET', '/api/v1/roles'],
      ['GET', '/api/v1/users'],
      ['GET', '/api/v1/audit-logs'],
      ['GET', '/api/v1/bookmarks'],
      ['GET', '/api/v1/notifications'],
    ] as const) {
      const res = await app.inject({ method, url });
      expect(res.statusCode).toBe(401);
    }
    await app.close();
  });

  it('denies READER from admin/editorial/translation mutations with 403', async () => {
    const app = await buildServer();
    const readerToken = await signAccessToken(
      { sub: '00000000-0000-0000-0000-000000000001', email: 'reader@passthemic.in', roles: ['READER'], sessionId: 's1' },
      config.jwtAccessSecret,
    );

    const rolesRes = await app.inject({
      method: 'GET',
      url: '/api/v1/roles',
      headers: { authorization: `Bearer ${readerToken}` },
    });
    expect(rolesRes.statusCode).toBe(403);

    const createContentRes = await app.inject({
      method: 'POST',
      url: '/api/v1/content',
      headers: { authorization: `Bearer ${readerToken}` },
      payload: { contentType: 'NEWS', title: 'Unauthorized', language: 'en' },
    });
    expect(createContentRes.statusCode).toBe(403);

    await app.close();
  });

  it('denies TRANSLATOR from creating primary articles with 403', async () => {
    const app = await buildServer();
    const translatorToken = await signAccessToken(
      { sub: '00000000-0000-0000-0000-000000000002', email: 'translator@passthemic.in', roles: ['TRANSLATOR'], sessionId: 's2' },
      config.jwtAccessSecret,
    );

    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/content',
      headers: { authorization: `Bearer ${translatorToken}` },
      payload: { contentType: 'NEWS', title: 'Unauthorized', language: 'te' },
    });
    expect(res.statusCode).toBe(403);

    await app.close();
  });

  it('denies READER from analytics export and advertisement management with 403', async () => {
    const app = await buildServer();
    const readerToken = await signAccessToken(
      { sub: '00000000-0000-0000-0000-000000000003', email: 'reader2@passthemic.in', roles: ['READER'], sessionId: 's3' },
      config.jwtAccessSecret,
    );

    const exportRes = await app.inject({
      method: 'GET',
      url: '/api/v1/analytics/export',
      headers: { authorization: `Bearer ${readerToken}` },
    });
    expect(exportRes.statusCode).toBe(403);

    const adsRes = await app.inject({
      method: 'POST',
      url: '/api/v1/advertisements',
      headers: { authorization: `Bearer ${readerToken}` },
      payload: {
        title: 'Test Ad',
        advertiserName: 'Test',
        placement: 'sidebar',
        creativeUrl: 'https://example.com/ad.png',
        targetUrl: 'https://example.com',
      },
    });
    expect(adsRes.statusCode).toBe(403);

    await app.close();
  });
});
