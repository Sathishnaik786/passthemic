import type { FastifyInstance } from 'fastify';
import { and, count, eq, gte, lte, or, isNull } from 'drizzle-orm';
import { z } from 'zod';
import { analyticsEvents, advertisements, sponsorships } from '@passthemic/database';
import type { Database } from '@passthemic/database';
import { requireAuth, requirePermission } from '../middleware/auth.js';

const ANALYTICS_EVENT_TYPES = [
  'PAGE_VIEW',
  'ARTICLE_VIEW',
  'ARTICLE_READ',
  'ARTICLE_BOOKMARK',
  'ARTICLE_SHARE',
  'ARTICLE_COMMENT',
  'SEARCH',
  'VIDEO_PLAY',
  'VIDEO_COMPLETE',
  'PODCAST_PLAY',
  'PODCAST_COMPLETE',
  'NEWSLETTER_SUBSCRIBE',
  'STORY_SUBMISSION',
] as const;

export async function monetizationRoutes(app: FastifyInstance, db: Database) {
  app.post('/api/v1/analytics/events', async (request, reply) => {
    const schema = z.object({
      eventType: z.enum(ANALYTICS_EVENT_TYPES),
      contentId: z.string().uuid().optional(),
      language: z.enum(['en', 'te']).optional(),
      region: z.string().max(64).optional(),
      platform: z.enum(['web', 'ios', 'android']).default('web'),
      referrer: z.string().max(500).optional(),
    });
    const parsed = schema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Invalid analytics event' },
      });
    }

    const [created] = await db
      .insert(analyticsEvents)
      .values({
        eventType: parsed.data.eventType,
        contentId: parsed.data.contentId,
        userId: request.auth?.userId ?? null,
        language: parsed.data.language,
        region: parsed.data.region,
        metadata: { platform: parsed.data.platform, referrer: parsed.data.referrer },
      })
      .returning({ id: analyticsEvents.id });

    return reply.status(201).send({ success: true, data: { id: created.id } });
  });

  app.get(
    '/api/v1/analytics/summary',
    { preHandler: [requireAuth, requirePermission('analytics.view')] },
    async (_request, reply) => {
      const [totalEvents] = await db.select({ count: count() }).from(analyticsEvents);
      return reply.send({
        success: true,
        data: {
          totalEvents: totalEvents?.count ?? 0,
        },
      });
    },
  );

  app.get(
    '/api/v1/analytics/export',
    { preHandler: [requireAuth, requirePermission('analytics.export')] },
    async (_request, reply) => {
      const rows = await db.select().from(analyticsEvents).limit(1000);
      const csvEscape = (val: string) => (/^[=+\-@]/.test(val) ? `'${val}` : val);
      const header = 'id,eventType,contentId,language,region,createdAt\n';
      const csv =
        header +
        rows
          .map(
            (r) =>
              `${r.id},${r.eventType},${r.contentId ?? ''},${r.language ?? ''},${csvEscape(r.region ?? '')},${r.createdAt.toISOString()}`,
          )
          .join('\n');

      reply.header('Content-Type', 'text/csv');
      reply.header('Content-Disposition', 'attachment; filename="passthemic-analytics.csv"');
      return reply.send(csv);
    },
  );

  app.get('/api/v1/advertisements/active', async (request, reply) => {
    const { placement } = request.query as { placement?: string };
    const now = new Date();
    const conditions = [
      eq(advertisements.status, 'ACTIVE'),
      or(isNull(advertisements.startsAt), lte(advertisements.startsAt, now)),
      or(isNull(advertisements.endsAt), gte(advertisements.endsAt, now)),
    ];
    if (placement) {
      conditions.push(eq(advertisements.placement, placement));
    }
    const list = await db
      .select({
        id: advertisements.id,
        title: advertisements.title,
        advertiserName: advertisements.advertiserName,
        placement: advertisements.placement,
        creativeUrl: advertisements.creativeUrl,
        targetUrl: advertisements.targetUrl,
      })
      .from(advertisements)
      .where(and(...conditions));

    return reply.send({ success: true, data: list });
  });

  app.post(
    '/api/v1/advertisements',
    { preHandler: [requireAuth, requirePermission('advertisements.manage')] },
    async (request, reply) => {
      const schema = z.object({
        title: z.string().min(2).max(200),
        advertiserName: z.string().min(2).max(150),
        placement: z.string().min(2).max(64),
        creativeUrl: z.string().url(),
        targetUrl: z.string().url(),
      });
      const parsed = schema.safeParse(request.body);
      if (!parsed.success) {
        return reply.status(400).send({
          success: false,
          error: { code: 'VALIDATION_ERROR', message: 'Invalid advertisement payload' },
        });
      }

      const [created] = await db
        .insert(advertisements)
        .values({ ...parsed.data, status: 'DRAFT' })
        .returning();

      return reply.status(201).send({ success: true, data: created });
    },
  );

  app.patch(
    '/api/v1/advertisements/:id/status',
    { preHandler: [requireAuth, requirePermission('advertisements.manage')] },
    async (request, reply) => {
      const { id } = request.params as { id: string };
      const schema = z.object({
        status: z.enum(['DRAFT', 'PENDING_APPROVAL', 'APPROVED', 'SCHEDULED', 'ACTIVE', 'PAUSED', 'COMPLETED', 'ARCHIVED']),
      });
      const parsed = schema.safeParse(request.body);
      if (!parsed.success) {
        return reply.status(400).send({
          success: false,
          error: { code: 'VALIDATION_ERROR', message: 'Invalid status' },
        });
      }
      await db.update(advertisements).set({ status: parsed.data.status }).where(eq(advertisements.id, id));
      return reply.send({ success: true, data: { id, status: parsed.data.status } });
    },
  );

  app.get(
    '/api/v1/sponsorships',
    { preHandler: [requireAuth, requirePermission('advertisements.manage')] },
    async (_request, reply) => {
      const list = await db.select().from(sponsorships);
      return reply.send({ success: true, data: list });
    },
  );

  app.post(
    '/api/v1/sponsorships',
    { preHandler: [requireAuth, requirePermission('advertisements.manage')] },
    async (request, reply) => {
      const schema = z.object({
        sponsorName: z.string().min(2).max(150),
        campaignTitle: z.string().min(2).max(200),
        disclosureText: z.string().min(5).max(500),
      });
      const parsed = schema.safeParse(request.body);
      if (!parsed.success) {
        return reply.status(400).send({
          success: false,
          error: { code: 'VALIDATION_ERROR', message: 'Invalid sponsorship payload' },
        });
      }
      const [created] = await db.insert(sponsorships).values(parsed.data).returning();
      return reply.status(201).send({ success: true, data: created });
    },
  );
}
