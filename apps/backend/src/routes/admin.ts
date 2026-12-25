import type { FastifyInstance } from 'fastify';
import { desc, eq } from 'drizzle-orm';
import { z } from 'zod';
import {
  roles,
  permissions,
  userRoles,
  users,
  userProfiles,
  auditLogs,
  advertisements,
  analyticsEvents,
} from '@passthemic/database';
import type { Database } from '@passthemic/database';
import { requireAuth, requirePermission } from '../middleware/auth.js';

export async function adminRoutes(app: FastifyInstance, db: Database) {
  app.get(
    '/api/v1/roles',
    { preHandler: [requireAuth, requirePermission('roles.manage')] },
    async (_request, reply) => {
      const list = await db.select().from(roles);
      return reply.send({ success: true, data: list });
    },
  );

  app.post(
    '/api/v1/roles',
    { preHandler: [requireAuth, requirePermission('roles.manage')] },
    async (request, reply) => {
      const schema = z.object({
        name: z.string().min(2).max(64),
        description: z.string().max(500).optional(),
      });
      const parsed = schema.safeParse(request.body);
      if (!parsed.success) {
        return reply.status(400).send({
          success: false,
          error: { code: 'VALIDATION_ERROR', message: 'Invalid role payload' },
        });
      }

      const [created] = await db
        .insert(roles)
        .values({ name: parsed.data.name.toUpperCase(), description: parsed.data.description, isSystem: false })
        .returning();

      await db.insert(auditLogs).values({
        actorId: request.auth!.userId,
        action: 'ROLE_CREATED',
        resourceType: 'role',
        resourceId: created.id,
        details: { name: created.name },
        ipAddress: request.ip,
      });

      return reply.status(201).send({ success: true, data: created });
    },
  );

  app.get(
    '/api/v1/permissions',
    { preHandler: [requireAuth, requirePermission('permissions.manage')] },
    async (_request, reply) => {
      const list = await db.select().from(permissions);
      return reply.send({ success: true, data: list });
    },
  );

  app.get(
    '/api/v1/users',
    { preHandler: [requireAuth, requirePermission('users.view')] },
    async (_request, reply) => {
      const list = await db
        .select({
          id: users.id,
          email: users.email,
          status: users.status,
          createdAt: users.createdAt,
          displayName: userProfiles.displayName,
        })
        .from(users)
        .leftJoin(userProfiles, eq(users.id, userProfiles.userId))
        .limit(100);
      return reply.send({ success: true, data: list });
    },
  );

  app.post(
    '/api/v1/users/:userId/roles',
    { preHandler: [requireAuth, requirePermission('roles.manage')] },
    async (request, reply) => {
      const { userId } = request.params as { userId: string };
      const schema = z.object({ roleId: z.string().uuid() });
      const parsed = schema.safeParse(request.body);
      if (!parsed.success) {
        return reply.status(400).send({
          success: false,
          error: { code: 'VALIDATION_ERROR', message: 'Invalid roleId' },
        });
      }

      await db
        .insert(userRoles)
        .values({ userId, roleId: parsed.data.roleId })
        .onConflictDoNothing();

      await db.insert(auditLogs).values({
        actorId: request.auth!.userId,
        action: 'USER_ROLE_ASSIGNED',
        resourceType: 'user',
        resourceId: userId,
        details: { roleId: parsed.data.roleId },
        ipAddress: request.ip,
      });

      return reply.status(201).send({ success: true, data: { userId, roleId: parsed.data.roleId } });
    },
  );

  app.patch(
    '/api/v1/users/:userId/status',
    { preHandler: [requireAuth, requirePermission('users.suspend')] },
    async (request, reply) => {
      const { userId } = request.params as { userId: string };
      const schema = z.object({ status: z.enum(['ACTIVE', 'SUSPENDED']) });
      const parsed = schema.safeParse(request.body);
      if (!parsed.success) {
        return reply.status(400).send({
          success: false,
          error: { code: 'VALIDATION_ERROR', message: 'Invalid status' },
        });
      }

      await db.update(users).set({ status: parsed.data.status, updatedAt: new Date() }).where(eq(users.id, userId));

      await db.insert(auditLogs).values({
        actorId: request.auth!.userId,
        action: 'USER_STATUS_UPDATED',
        resourceType: 'user',
        resourceId: userId,
        details: { status: parsed.data.status },
        ipAddress: request.ip,
      });

      return reply.send({ success: true, data: { userId, status: parsed.data.status } });
    },
  );

  app.get(
    '/api/v1/audit-logs',
    { preHandler: [requireAuth, requirePermission('audit_logs.view')] },
    async (_request, reply) => {
      const list = await db.select().from(auditLogs).orderBy(desc(auditLogs.createdAt)).limit(100);
      return reply.send({ success: true, data: list });
    },
  );

  app.get(
    '/api/v1/analytics/events',
    { preHandler: [requireAuth, requirePermission('analytics.view')] },
    async (_request, reply) => {
      const list = await db
        .select()
        .from(analyticsEvents)
        .orderBy(desc(analyticsEvents.createdAt))
        .limit(100);
      return reply.send({ success: true, data: list });
    },
  );

  app.get(
    '/api/v1/advertisements',
    { preHandler: [requireAuth, requirePermission('advertisements.manage')] },
    async (_request, reply) => {
      const list = await db.select().from(advertisements);
      return reply.send({ success: true, data: list });
    },
  );
}
