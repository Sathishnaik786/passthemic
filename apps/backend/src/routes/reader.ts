import type { FastifyInstance } from 'fastify';
import { and, desc, eq } from 'drizzle-orm';
import { z } from 'zod';
import {
  bookmarks,
  readingHistory,
  storySubmissions,
  newsletterSubscribers,
  comments,
  commentReports,
  reactions,
  polls,
  pollVotes,
  notifications,
  userProfiles,
} from '@passthemic/database';
import type { Database } from '@passthemic/database';
import { requireAuth, requirePermission } from '../middleware/auth.js';

export async function readerRoutes(app: FastifyInstance, db: Database) {
  app.get('/api/v1/bookmarks', { preHandler: requireAuth }, async (request, reply) => {
    const list = await db
      .select()
      .from(bookmarks)
      .where(eq(bookmarks.userId, request.auth!.userId))
      .orderBy(desc(bookmarks.createdAt));
    return reply.send({ success: true, data: list });
  });

  app.post('/api/v1/bookmarks/:contentId', { preHandler: requireAuth }, async (request, reply) => {
    const { contentId } = request.params as { contentId: string };
    await db
      .insert(bookmarks)
      .values({ userId: request.auth!.userId, contentId })
      .onConflictDoNothing();
    return reply.status(201).send({ success: true, data: { contentId, bookmarked: true } });
  });

  app.delete('/api/v1/bookmarks/:contentId', { preHandler: requireAuth }, async (request, reply) => {
    const { contentId } = request.params as { contentId: string };
    await db
      .delete(bookmarks)
      .where(and(eq(bookmarks.userId, request.auth!.userId), eq(bookmarks.contentId, contentId)));
    return reply.send({ success: true, data: { contentId, bookmarked: false } });
  });

  app.get('/api/v1/reading-history', { preHandler: requireAuth }, async (request, reply) => {
    const list = await db
      .select()
      .from(readingHistory)
      .where(eq(readingHistory.userId, request.auth!.userId))
      .orderBy(desc(readingHistory.lastReadAt))
      .limit(50);
    return reply.send({ success: true, data: list });
  });

  app.post('/api/v1/submissions', async (request, reply) => {
    const schema = z.object({
      submitterName: z.string().min(2).max(120),
      submitterEmail: z.string().email(),
      language: z.enum(['en', 'te']).default('en'),
      title: z.string().min(5).max(300),
      body: z.string().min(20).max(10000),
      region: z.string().default('TELANGANA'),
    });
    const parsed = schema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Invalid story submission' },
      });
    }

    const [created] = await db
      .insert(storySubmissions)
      .values(parsed.data)
      .returning({ id: storySubmissions.id, status: storySubmissions.status });

    return reply.status(201).send({ success: true, data: created });
  });

  app.post('/api/v1/newsletter/subscribe', async (request, reply) => {
    const schema = z.object({
      email: z.string().email(),
      preferredLanguage: z.enum(['en', 'te']).default('en'),
    });
    const parsed = schema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Invalid email address' },
      });
    }

    await db
      .insert(newsletterSubscribers)
      .values({
        email: parsed.data.email.toLowerCase(),
        preferredLanguage: parsed.data.preferredLanguage,
      })
      .onConflictDoNothing();

    return reply.status(201).send({ success: true, data: { subscribed: true } });
  });

  app.get('/api/v1/content/:contentId/comments', async (request, reply) => {
    const { contentId } = request.params as { contentId: string };
    const list = await db
      .select()
      .from(comments)
      .where(and(eq(comments.contentId, contentId), eq(comments.status, 'APPROVED')))
      .orderBy(desc(comments.createdAt));
    return reply.send({ success: true, data: list });
  });

  app.post('/api/v1/content/:contentId/comments', { preHandler: requireAuth }, async (request, reply) => {
    const { contentId } = request.params as { contentId: string };
    const schema = z.object({ body: z.string().min(2).max(2000), parentId: z.string().uuid().optional() });
    const parsed = schema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Invalid comment body' },
      });
    }

    const [created] = await db
      .insert(comments)
      .values({
        contentId,
        userId: request.auth!.userId,
        parentId: parsed.data.parentId,
        body: parsed.data.body,
        status: 'APPROVED',
      })
      .returning();

    return reply.status(201).send({ success: true, data: created });
  });

  app.delete('/api/v1/comments/:id', { preHandler: requireAuth }, async (request, reply) => {
    const { id } = request.params as { id: string };
    const [existing] = await db.select().from(comments).where(eq(comments.id, id)).limit(1);
    if (!existing) {
      return reply.status(404).send({ success: false, error: { code: 'NOT_FOUND', message: 'Comment not found' } });
    }
    const isModerator = request.auth!.permissions.includes('comments.moderate');
    if (existing.userId !== request.auth!.userId && !isModerator) {
      return reply.status(403).send({ success: false, error: { code: 'FORBIDDEN', message: 'Cannot delete this comment' } });
    }
    await db.delete(comments).where(eq(comments.id, id));
    return reply.send({ success: true, data: { deleted: true } });
  });

  app.post('/api/v1/comments/:id/report', { preHandler: requireAuth }, async (request, reply) => {
    const { id } = request.params as { id: string };
    const schema = z.object({ reason: z.string().min(3).max(500) });
    const parsed = schema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Reason required' } });
    }
    await db.insert(commentReports).values({
      commentId: id,
      reportedBy: request.auth!.userId,
      reason: parsed.data.reason,
    });
    return reply.status(201).send({ success: true, data: { reported: true } });
  });

  app.patch(
    '/api/v1/comments/:id/moderate',
    { preHandler: [requireAuth, requirePermission('comments.moderate')] },
    async (request, reply) => {
      const { id } = request.params as { id: string };
      const schema = z.object({ status: z.enum(['APPROVED', 'HIDDEN', 'REJECTED']) });
      const parsed = schema.safeParse(request.body);
      if (!parsed.success) {
        return reply.status(400).send({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Invalid status' } });
      }
      await db.update(comments).set({ status: parsed.data.status }).where(eq(comments.id, id));
      return reply.send({ success: true, data: { id, status: parsed.data.status } });
    },
  );

  app.post('/api/v1/content/:contentId/reactions', { preHandler: requireAuth }, async (request, reply) => {
    const { contentId } = request.params as { contentId: string };
    const schema = z.object({ reactionType: z.enum(['LIKE', 'INSIGHTFUL', 'SUPPORT']) });
    const parsed = schema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Invalid reaction' } });
    }
    await db
      .insert(reactions)
      .values({ userId: request.auth!.userId, contentId, reactionType: parsed.data.reactionType })
      .onConflictDoNothing();
    return reply.status(201).send({ success: true, data: { reacted: true } });
  });

  app.get('/api/v1/polls', async (_request, reply) => {
    const list = await db.select().from(polls).where(eq(polls.isActive, true));
    return reply.send({ success: true, data: list });
  });

  app.post('/api/v1/polls/:pollId/vote', { preHandler: requireAuth }, async (request, reply) => {
    const { pollId } = request.params as { pollId: string };
    const schema = z.object({ optionId: z.string().uuid() });
    const parsed = schema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Invalid optionId' } });
    }
    await db
      .insert(pollVotes)
      .values({ pollId, optionId: parsed.data.optionId, userId: request.auth!.userId })
      .onConflictDoNothing();
    return reply.status(201).send({ success: true, data: { voted: true } });
  });

  app.get('/api/v1/notifications', { preHandler: requireAuth }, async (request, reply) => {
    const list = await db
      .select()
      .from(notifications)
      .where(eq(notifications.userId, request.auth!.userId))
      .orderBy(desc(notifications.createdAt))
      .limit(50);
    return reply.send({ success: true, data: list });
  });

  app.patch('/api/v1/notifications/:id/read', { preHandler: requireAuth }, async (request, reply) => {
    const { id } = request.params as { id: string };
    await db
      .update(notifications)
      .set({ isRead: true })
      .where(and(eq(notifications.id, id), eq(notifications.userId, request.auth!.userId)));
    return reply.send({ success: true, data: { id, isRead: true } });
  });

  app.patch('/api/v1/profile', { preHandler: requireAuth }, async (request, reply) => {
    const schema = z.object({
      displayName: z.string().min(2).max(120).optional(),
      bio: z.string().max(1000).optional(),
      preferredLanguage: z.enum(['en', 'te']).optional(),
      location: z.string().max(120).optional(),
    });
    const parsed = schema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Invalid profile update' } });
    }
    await db
      .update(userProfiles)
      .set({ ...parsed.data, updatedAt: new Date() })
      .where(eq(userProfiles.userId, request.auth!.userId));
    return reply.send({ success: true, data: { updated: true } });
  });
}
