import type { FastifyInstance } from 'fastify';
import { eq } from 'drizzle-orm';
import { registerSchema, loginSchema } from '@passthemic/validation';
import { hashPassword, verifyPassword, signAccessToken, signRefreshToken } from '@passthemic/auth';
import { users, userProfiles, sessions, roles, userRoles, loginAttempts } from '@passthemic/database';
import type { Database } from '@passthemic/database';
import type { RoleName } from '@passthemic/permissions';
import { config } from '../config.js';
import { requireAuth } from '../middleware/auth.js';

export async function authRoutes(app: FastifyInstance, db: Database) {
  app.post('/api/v1/auth/register', async (request, reply) => {
    const parsed = registerSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Invalid registration data', details: parsed.error.flatten() },
      });
    }

    const { email, password, displayName, preferredLanguage } = parsed.data;
    const existing = await db.select({ id: users.id }).from(users).where(eq(users.email, email.toLowerCase())).limit(1);
    if (existing.length > 0) {
      return reply.status(409).send({
        success: false,
        error: { code: 'EMAIL_EXISTS', message: 'An account with this email already exists' },
      });
    }

    const passwordHash = await hashPassword(password);
    const [createdUser] = await db
      .insert(users)
      .values({ email: email.toLowerCase(), passwordHash, status: 'ACTIVE' })
      .returning({ id: users.id, email: users.email });

    await db.insert(userProfiles).values({
      userId: createdUser.id,
      displayName,
      preferredLanguage,
    });

    const [readerRole] = await db.select().from(roles).where(eq(roles.name, 'READER')).limit(1);
    if (readerRole) {
      await db.insert(userRoles).values({ userId: createdUser.id, roleId: readerRole.id });
    }

    return reply.status(201).send({
      success: true,
      data: { id: createdUser.id, email: createdUser.email, displayName, preferredLanguage },
    });
  });

  app.post('/api/v1/auth/login', async (request, reply) => {
    const parsed = loginSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Invalid login payload' },
      });
    }

    const email = parsed.data.email.toLowerCase();
    const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);

    if (!user || !(await verifyPassword(user.passwordHash, parsed.data.password))) {
      await db.insert(loginAttempts).values({ email, ipAddress: request.ip, success: false });
      return reply.status(401).send({
        success: false,
        error: { code: 'INVALID_CREDENTIALS', message: 'Invalid email or password' },
      });
    }

    if (user.status === 'SUSPENDED') {
      return reply.status(403).send({
        success: false,
        error: { code: 'ACCOUNT_SUSPENDED', message: 'Account is suspended' },
      });
    }

    await db.insert(loginAttempts).values({ email, ipAddress: request.ip, success: true });

    const assignedRoles = await db
      .select({ name: roles.name })
      .from(userRoles)
      .innerJoin(roles, eq(userRoles.roleId, roles.id))
      .where(eq(userRoles.userId, user.id));

    const roleNames = (assignedRoles.length > 0 ? assignedRoles.map((r) => r.name) : ['READER']) as RoleName[];

    const [session] = await db
      .insert(sessions)
      .values({
        userId: user.id,
        userAgent: request.headers['user-agent'] ?? null,
        ipAddress: request.ip,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      })
      .returning({ id: sessions.id });

    const accessToken = await signAccessToken(
      { sub: user.id, email: user.email, roles: roleNames, sessionId: session.id },
      config.jwtAccessSecret,
    );
    const refreshToken = await signRefreshToken(user.id, session.id, config.jwtRefreshSecret);

    reply.setCookie('ptm_access_token', accessToken, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      secure: config.nodeEnv === 'production',
      maxAge: 15 * 60,
    });

    reply.setCookie('ptm_refresh_token', refreshToken, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/api/v1/auth/refresh',
      secure: config.nodeEnv === 'production',
      maxAge: 7 * 24 * 60 * 60,
    });

    return reply.send({
      success: true,
      data: {
        accessToken,
        refreshToken,
        user: { id: user.id, email: user.email, roles: roleNames },
      },
    });
  });

  app.post('/api/v1/auth/logout', { preHandler: requireAuth }, async (request, reply) => {
    if (request.auth?.sessionId) {
      await db
        .update(sessions)
        .set({ revokedAt: new Date() })
        .where(eq(sessions.id, request.auth.sessionId));
    }
    reply.clearCookie('ptm_access_token', { path: '/' });
    reply.clearCookie('ptm_refresh_token', { path: '/api/v1/auth/refresh' });
    return reply.send({ success: true, data: { loggedOut: true } });
  });

  app.get('/api/v1/auth/me', { preHandler: requireAuth }, async (request, reply) => {
    return reply.send({ success: true, data: request.auth });
  });
}
