import {
  pgTable,
  uuid,
  varchar,
  text,
  boolean,
  integer,
  timestamp,
  jsonb,
  primaryKey,
  index,
} from 'drizzle-orm/pg-core';
import {
  contentTypeEnum,
  editorialStatusEnum,
  languageEnum,
  mediaTypeEnum,
  regionEnum,
  translationStatusEnum,
} from './enums.js';
import { users } from './identity.js';

export const categories = pgTable('categories', {
  id: uuid('id').defaultRandom().primaryKey(),
  slug: varchar('slug', { length: 120 }).notNull().unique(),
  nameEn: varchar('name_en', { length: 120 }).notNull(),
  nameTe: varchar('name_te', { length: 120 }).notNull(),
  descriptionEn: text('description_en'),
  descriptionTe: text('description_te'),
  displayOrder: integer('display_order').default(0).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const tags = pgTable('tags', {
  id: uuid('id').defaultRandom().primaryKey(),
  slug: varchar('slug', { length: 120 }).notNull().unique(),
  nameEn: varchar('name_en', { length: 120 }).notNull(),
  nameTe: varchar('name_te', { length: 120 }).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const mediaAssets = pgTable('media_assets', {
  id: uuid('id').defaultRandom().primaryKey(),
  uploadedBy: uuid('uploaded_by')
    .notNull()
    .references(() => users.id),
  mediaType: mediaTypeEnum('media_type').notNull(),
  storagePath: text('storage_path').notNull(),
  publicUrl: text('public_url').notNull(),
  mimeType: varchar('mime_type', { length: 120 }).notNull(),
  fileSizeBytes: integer('file_size_bytes').notNull(),
  width: integer('width'),
  height: integer('height'),
  durationSeconds: integer('duration_seconds'),
  altTextEn: text('alt_text_en'),
  altTextTe: text('alt_text_te'),
  captionEn: text('caption_en'),
  captionTe: text('caption_te'),
  copyrightInfo: text('copyright_info'),
  sourceInfo: text('source_info'),
  folder: varchar('folder', { length: 120 }).default('general').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const content = pgTable(
  'content',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    contentType: contentTypeEnum('content_type').notNull(),
    status: editorialStatusEnum('status').default('DRAFT').notNull(),
    region: regionEnum('region').default('TELANGANA').notNull(),
    primaryAuthorId: uuid('primary_author_id')
      .notNull()
      .references(() => users.id),
    featuredMediaId: uuid('featured_media_id').references(() => mediaAssets.id),
    isBreaking: boolean('is_breaking').default(false).notNull(),
    isFeatured: boolean('is_featured').default(false).notNull(),
    isSponsored: boolean('is_sponsored').default(false).notNull(),
    commentsEnabled: boolean('comments_enabled').default(true).notNull(),
    sourceAttribution: text('source_attribution'),
    viewCount: integer('view_count').default(0).notNull(),
    scheduledFor: timestamp('scheduled_for', { withTimezone: true }),
    publishedAt: timestamp('published_at', { withTimezone: true }),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => [
    index('content_status_published_idx').on(table.status, table.publishedAt),
    index('content_type_idx').on(table.contentType),
    index('content_region_idx').on(table.region),
  ],
);

export const contentTranslations = pgTable(
  'content_translations',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    contentId: uuid('content_id')
      .notNull()
      .references(() => content.id, { onDelete: 'cascade' }),
    language: languageEnum('language').notNull(),
    slug: varchar('slug', { length: 220 }).notNull().unique(),
    title: varchar('title', { length: 300 }).notNull(),
    subtitle: varchar('subtitle', { length: 500 }),
    summary: text('summary'),
    blocks: jsonb('blocks').default([]).notNull(),
    readingTimeMinutes: integer('reading_time_minutes').default(1).notNull(),
    translationStatus: translationStatusEnum('translation_status').default('DRAFT').notNull(),
    translatorId: uuid('translator_id').references(() => users.id),
    seoTitle: varchar('seo_title', { length: 160 }),
    seoDescription: varchar('seo_description', { length: 320 }),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index('content_translations_content_lang_idx').on(table.contentId, table.language),
    index('content_translations_slug_idx').on(table.slug),
  ],
);

export const contentVersions = pgTable('content_versions', {
  id: uuid('id').defaultRandom().primaryKey(),
  contentTranslationId: uuid('content_translation_id')
    .notNull()
    .references(() => contentTranslations.id, { onDelete: 'cascade' }),
  versionNumber: integer('version_number').notNull(),
  title: varchar('title', { length: 300 }).notNull(),
  blocks: jsonb('blocks').notNull(),
  editedBy: uuid('edited_by')
    .notNull()
    .references(() => users.id),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const contentAuthors = pgTable(
  'content_authors',
  {
    contentId: uuid('content_id')
      .notNull()
      .references(() => content.id, { onDelete: 'cascade' }),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    roleLabel: varchar('role_label', { length: 64 }).default('Author').notNull(),
  },
  (table) => [primaryKey({ columns: [table.contentId, table.userId] })],
);

export const contentCategories = pgTable(
  'content_categories',
  {
    contentId: uuid('content_id')
      .notNull()
      .references(() => content.id, { onDelete: 'cascade' }),
    categoryId: uuid('category_id')
      .notNull()
      .references(() => categories.id, { onDelete: 'cascade' }),
  },
  (table) => [primaryKey({ columns: [table.contentId, table.categoryId] })],
);

export const contentTags = pgTable(
  'content_tags',
  {
    contentId: uuid('content_id')
      .notNull()
      .references(() => content.id, { onDelete: 'cascade' }),
    tagId: uuid('tag_id')
      .notNull()
      .references(() => tags.id, { onDelete: 'cascade' }),
  },
  (table) => [primaryKey({ columns: [table.contentId, table.tagId] })],
);
