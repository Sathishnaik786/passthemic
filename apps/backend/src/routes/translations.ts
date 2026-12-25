import type { FastifyInstance } from 'fastify';
import { and, eq } from 'drizzle-orm';
import { z } from 'zod';
import {
  content,
  contentTranslations,
  contentVersions,
  translationReviews,
} from '@passthemic/database';
import type { Database } from '@passthemic/database';
import { canTransitionTranslationStatus } from '@passthemic/editorial';
import { hasAnyPermission } from '@passthemic/permissions';
import { slugify, estimateReadingTimeMinutes } from '@passthemic/shared';
import type { TranslationStatus } from '@passthemic/types';
import { requireAuth, requirePermission } from '../middleware/auth.js';

export async function translationRoutes(app: FastifyInstance, db: Database) {
  app.get('/api/v1/translations/queue', { preHandler: requireAuth }, async (request, reply) => {
    if (!hasAnyPermission(request.auth!.permissions, ['translations.create', 'translations.review', 'translations.publish'])) {
      return reply.status(403).send({
        success: false,
        error: { code: 'FORBIDDEN', message: 'Missing translation permission' },
      });
    }

    const items = await db
      .select({
        id: contentTranslations.id,
        contentId: contentTranslations.contentId,
        language: contentTranslations.language,
        title: contentTranslations.title,
        slug: contentTranslations.slug,
        translationStatus: contentTranslations.translationStatus,
        translatorId: contentTranslations.translatorId,
        updatedAt: contentTranslations.updatedAt,
      })
      .from(contentTranslations);

    return reply.send({ success: true, data: items });
  });

  app.post(
    '/api/v1/content/:contentId/translations',
    { preHandler: [requireAuth, requirePermission('translations.create')] },
    async (request, reply) => {
      const { contentId } = request.params as { contentId: string };
      const schema = z.object({
        language: z.enum(['en', 'te']),
        title: z.string().min(3).max(300),
        subtitle: z.string().max(500).optional(),
        summary: z.string().max(1000).optional(),
        blocks: z.array(z.object({ id: z.string(), type: z.string(), data: z.record(z.unknown()) })).default([]),
        seoTitle: z.string().max(160).optional(),
        seoDescription: z.string().max(320).optional(),
      });

      const parsed = schema.safeParse(request.body);
      if (!parsed.success) {
        return reply.status(400).send({
          success: false,
          error: { code: 'VALIDATION_ERROR', message: 'Invalid translation payload' },
        });
      }

      const [parent] = await db.select({ id: content.id }).from(content).where(eq(content.id, contentId)).limit(1);
      if (!parent) {
        return reply.status(404).send({
          success: false,
          error: { code: 'NOT_FOUND', message: 'Parent content not found' },
        });
      }

      const data = parsed.data;
      const slug = `${slugify(data.title) || 'story'}-${data.language}-${Date.now().toString(36)}`;
      const readingTimeMinutes = estimateReadingTimeMinutes(JSON.stringify(data.blocks));

      const [existing] = await db
        .select()
        .from(contentTranslations)
        .where(and(eq(contentTranslations.contentId, contentId), eq(contentTranslations.language, data.language)))
        .limit(1);

      if (existing) {
        await db
          .update(contentTranslations)
          .set({
            title: data.title,
            subtitle: data.subtitle,
            summary: data.summary,
            blocks: data.blocks,
            readingTimeMinutes,
            seoTitle: data.seoTitle,
            seoDescription: data.seoDescription,
            translatorId: request.auth!.userId,
            updatedAt: new Date(),
          })
          .where(eq(contentTranslations.id, existing.id));

        await db.insert(contentVersions).values({
          contentTranslationId: existing.id,
          versionNumber: 2,
          title: data.title,
          blocks: data.blocks,
          editedBy: request.auth!.userId,
        });

        return reply.send({ success: true, data: { id: existing.id, language: data.language } });
      }

      const [created] = await db
        .insert(contentTranslations)
        .values({
          contentId,
          language: data.language,
          slug,
          title: data.title,
          subtitle: data.subtitle,
          summary: data.summary,
          blocks: data.blocks,
          readingTimeMinutes,
          translationStatus: 'DRAFT',
          translatorId: request.auth!.userId,
          seoTitle: data.seoTitle,
          seoDescription: data.seoDescription,
        })
        .returning({ id: contentTranslations.id });

      return reply.status(201).send({ success: true, data: { id: created.id, slug, language: data.language } });
    },
  );

  app.post('/api/v1/translations/:id/transition', { preHandler: requireAuth }, async (request, reply) => {
    const { id } = request.params as { id: string };
    const schema = z.object({
      toStatus: z.enum([
        'DRAFT',
        'TRANSLATION_ASSIGNED',
        'TRANSLATION_IN_PROGRESS',
        'TRANSLATION_REVIEW',
        'APPROVED',
        'PUBLISHED',
      ]),
      notes: z.string().max(1000).optional(),
    });
    const parsed = schema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Invalid translation transition' },
      });
    }

    const [translation] = await db
      .select()
      .from(contentTranslations)
      .where(eq(contentTranslations.id, id))
      .limit(1);

    if (!translation) {
      return reply.status(404).send({
        success: false,
        error: { code: 'NOT_FOUND', message: 'Translation not found' },
      });
    }

    const toStatus = parsed.data.toStatus as TranslationStatus;
    if (!canTransitionTranslationStatus(translation.translationStatus as TranslationStatus, toStatus)) {
      return reply.status(400).send({
        success: false,
        error: {
          code: 'INVALID_TRANSITION',
          message: `Cannot transition translation from ${translation.translationStatus} to ${toStatus}`,
        },
      });
    }

    const perms = request.auth!.permissions;
    const required =
      toStatus === 'PUBLISHED'
        ? 'translations.publish'
        : toStatus === 'APPROVED' || toStatus === 'TRANSLATION_ASSIGNED'
          ? 'translations.review'
          : 'translations.create';

    if (!perms.includes(required)) {
      return reply.status(403).send({
        success: false,
        error: { code: 'FORBIDDEN', message: `Missing permission: ${required}` },
      });
    }

    await db
      .update(contentTranslations)
      .set({ translationStatus: toStatus, updatedAt: new Date() })
      .where(eq(contentTranslations.id, id));

    await db.insert(translationReviews).values({
      contentTranslationId: id,
      reviewerId: request.auth!.userId,
      status: toStatus,
      notes: parsed.data.notes,
    });

    return reply.send({ success: true, data: { id, translationStatus: toStatus } });
  });
}
