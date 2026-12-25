import type { FastifyInstance } from 'fastify';
import { and, desc, eq, ilike } from 'drizzle-orm';
import { z } from 'zod';
import {
  content,
  contentTranslations,
  categories,
  tags,
  workflowTransitions,
} from '@passthemic/database';
import type { Database } from '@passthemic/database';
import { createContentSchema, paginationSchema } from '@passthemic/validation';
import { canTransitionEditorialStatus } from '@passthemic/editorial';
import { slugify, estimateReadingTimeMinutes } from '@passthemic/shared';
import type { EditorialStatus } from '@passthemic/types';
import { requireAuth, requirePermission } from '../middleware/auth.js';

export async function contentRoutes(app: FastifyInstance, db: Database) {
  app.get('/api/v1/content', async (request, reply) => {
    const querySchema = paginationSchema.extend({
      language: z.enum(['en', 'te']).default('en'),
      contentType: z.string().optional(),
      region: z.string().optional(),
      q: z.string().optional(),
    });
    const parsed = querySchema.safeParse(request.query);
    if (!parsed.success) {
      return reply.status(400).send({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Invalid query parameters' },
      });
    }

    const { page, limit, language, contentType, q } = parsed.data;
    const offset = (page - 1) * limit;

    const conditions = [
      eq(content.status, 'PUBLISHED'),
      eq(contentTranslations.language, language),
    ];
    if (contentType) {
      conditions.push(eq(content.contentType, contentType as never));
    }
    if (q) {
      conditions.push(ilike(contentTranslations.title, `%${q}%`));
    }

    const items = await db
      .select({
        id: content.id,
        contentType: content.contentType,
        region: content.region,
        isBreaking: content.isBreaking,
        isFeatured: content.isFeatured,
        isSponsored: content.isSponsored,
        publishedAt: content.publishedAt,
        viewCount: content.viewCount,
        slug: contentTranslations.slug,
        title: contentTranslations.title,
        subtitle: contentTranslations.subtitle,
        summary: contentTranslations.summary,
        readingTimeMinutes: contentTranslations.readingTimeMinutes,
        language: contentTranslations.language,
      })
      .from(content)
      .innerJoin(contentTranslations, eq(content.id, contentTranslations.contentId))
      .where(and(...conditions))
      .orderBy(desc(content.publishedAt))
      .limit(limit)
      .offset(offset);

    return reply.send({
      success: true,
      data: items,
      meta: { page, limit },
    });
  });

  app.get('/api/v1/content/:slug', async (request, reply) => {
    const { slug } = request.params as { slug: string };
    const [article] = await db
      .select({
        id: content.id,
        contentType: content.contentType,
        status: content.status,
        region: content.region,
        isSponsored: content.isSponsored,
        sourceAttribution: content.sourceAttribution,
        publishedAt: content.publishedAt,
        viewCount: content.viewCount,
        slug: contentTranslations.slug,
        title: contentTranslations.title,
        subtitle: contentTranslations.subtitle,
        summary: contentTranslations.summary,
        blocks: contentTranslations.blocks,
        readingTimeMinutes: contentTranslations.readingTimeMinutes,
        language: contentTranslations.language,
      })
      .from(contentTranslations)
      .innerJoin(content, eq(contentTranslations.contentId, content.id))
      .where(and(eq(contentTranslations.slug, slug), eq(content.status, 'PUBLISHED')))
      .limit(1);

    if (!article) {
      return reply.status(404).send({
        success: false,
        error: { code: 'NOT_FOUND', message: 'Article not found' },
      });
    }

    return reply.send({ success: true, data: article });
  });

  app.post(
    '/api/v1/content',
    { preHandler: [requireAuth, requirePermission('articles.create')] },
    async (request, reply) => {
      const parsed = createContentSchema.safeParse(request.body);
      if (!parsed.success) {
        return reply.status(400).send({
          success: false,
          error: { code: 'VALIDATION_ERROR', message: 'Invalid content payload', details: parsed.error.flatten() },
        });
      }

      const data = parsed.data;
      const slug = data.slug ? slugify(data.slug) : `${slugify(data.title)}-${Date.now().toString(36)}`;
      const plainText = data.blocks.map((b) => JSON.stringify(b.data)).join(' ');
      const readingTimeMinutes = estimateReadingTimeMinutes(plainText);

      const [created] = await db
        .insert(content)
        .values({
          contentType: data.contentType,
          region: data.region,
          primaryAuthorId: request.auth!.userId,
          isBreaking: data.isBreaking,
          isFeatured: data.isFeatured,
          isSponsored: data.isSponsored,
          sourceAttribution: data.sourceAttribution,
          status: 'DRAFT',
        })
        .returning({ id: content.id, status: content.status });

      await db.insert(contentTranslations).values({
        contentId: created.id,
        language: data.language,
        slug,
        title: data.title,
        subtitle: data.subtitle,
        summary: data.summary,
        blocks: data.blocks,
        readingTimeMinutes,
      });

      return reply.status(201).send({
        success: true,
        data: { id: created.id, slug, status: created.status },
      });
    },
  );

  app.post(
    '/api/v1/content/:id/transition',
    { preHandler: requireAuth },
    async (request, reply) => {
      const { id } = request.params as { id: string };
      const bodySchema = z.object({
        toStatus: z.string(),
        comment: z.string().max(1000).optional(),
      });
      const parsed = bodySchema.safeParse(request.body);
      if (!parsed.success) {
        return reply.status(400).send({
          success: false,
          error: { code: 'VALIDATION_ERROR', message: 'Invalid transition payload' },
        });
      }

      const [existing] = await db.select().from(content).where(eq(content.id, id)).limit(1);
      if (!existing) {
        return reply.status(404).send({
          success: false,
          error: { code: 'NOT_FOUND', message: 'Content not found' },
        });
      }

      const check = canTransitionEditorialStatus(
        existing.status as EditorialStatus,
        parsed.data.toStatus as EditorialStatus,
        request.auth!.permissions,
      );
      if (!check.allowed) {
        return reply.status(403).send({
          success: false,
          error: { code: 'TRANSITION_DENIED', message: check.reason ?? 'Transition not allowed' },
        });
      }

      const updateValues: Record<string, unknown> = {
        status: parsed.data.toStatus,
        updatedAt: new Date(),
      };
      if (parsed.data.toStatus === 'PUBLISHED') {
        updateValues.publishedAt = new Date();
      }

      await db.update(content).set(updateValues).where(eq(content.id, id));
      await db.insert(workflowTransitions).values({
        contentId: id,
        actorId: request.auth!.userId,
        fromStatus: existing.status,
        toStatus: parsed.data.toStatus as never,
        comment: parsed.data.comment,
      });

      return reply.send({
        success: true,
        data: { id, fromStatus: existing.status, toStatus: parsed.data.toStatus },
      });
    },
  );

  app.get('/api/v1/categories', async (_request, reply) => {
    const list = await db.select().from(categories).orderBy(categories.displayOrder);
    return reply.send({ success: true, data: list });
  });

  app.get('/api/v1/tags', async (_request, reply) => {
    const list = await db.select().from(tags);
    return reply.send({ success: true, data: list });
  });
}
