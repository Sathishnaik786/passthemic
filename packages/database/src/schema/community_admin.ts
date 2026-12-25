import { pgTable, uuid, varchar, text, boolean, integer, timestamp, jsonb } from 'drizzle-orm/pg-core';
import { languageEnum, submissionStatusEnum } from './enums.js';
import { users } from './identity.js';

export const contributorProfiles = pgTable('contributor_profiles', {
  userId: uuid('user_id')
    .primaryKey()
    .references(() => users.id, { onDelete: 'cascade' }),
  headline: varchar('headline', { length: 200 }),
  expertise: text('expertise'),
  isVerified: boolean('is_verified').default(false).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const storySubmissions = pgTable('story_submissions', {
  id: uuid('id').defaultRandom().primaryKey(),
  submittedBy: uuid('submitted_by').references(() => users.id),
  submitterName: varchar('submitter_name', { length: 120 }).notNull(),
  submitterEmail: varchar('submitter_email', { length: 255 }).notNull(),
  language: languageEnum('language').default('en').notNull(),
  title: varchar('title', { length: 300 }).notNull(),
  body: text('body').notNull(),
  region: varchar('region', { length: 64 }).default('TELANGANA').notNull(),
  status: submissionStatusEnum('status').default('PENDING').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const submissionReviews = pgTable('submission_reviews', {
  id: uuid('id').defaultRandom().primaryKey(),
  submissionId: uuid('submission_id')
    .notNull()
    .references(() => storySubmissions.id, { onDelete: 'cascade' }),
  reviewerId: uuid('reviewer_id')
    .notNull()
    .references(() => users.id),
  decision: submissionStatusEnum('decision').notNull(),
  notes: text('notes'),
  reviewedAt: timestamp('reviewed_at', { withTimezone: true }).defaultNow().notNull(),
});

export const contactEnquiries = pgTable('contact_enquiries', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: varchar('name', { length: 120 }).notNull(),
  email: varchar('email', { length: 255 }).notNull(),
  subject: varchar('subject', { length: 200 }).notNull(),
  message: text('message').notNull(),
  status: varchar('status', { length: 32 }).default('OPEN').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const advertisements = pgTable('advertisements', {
  id: uuid('id').defaultRandom().primaryKey(),
  title: varchar('title', { length: 200 }).notNull(),
  advertiserName: varchar('advertiser_name', { length: 150 }).notNull(),
  placement: varchar('placement', { length: 64 }).notNull(),
  creativeUrl: text('creative_url').notNull(),
  targetUrl: text('target_url').notNull(),
  status: varchar('status', { length: 32 }).default('DRAFT').notNull(),
  impressions: integer('impressions').default(0).notNull(),
  clicks: integer('clicks').default(0).notNull(),
  startsAt: timestamp('starts_at', { withTimezone: true }),
  endsAt: timestamp('ends_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const sponsorships = pgTable('sponsorships', {
  id: uuid('id').defaultRandom().primaryKey(),
  sponsorName: varchar('sponsor_name', { length: 150 }).notNull(),
  campaignTitle: varchar('campaign_title', { length: 200 }).notNull(),
  disclosureText: text('disclosure_text').notNull(),
  isActive: boolean('is_active').default(true).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const analyticsEvents = pgTable('analytics_events', {
  id: uuid('id').defaultRandom().primaryKey(),
  eventType: varchar('event_type', { length: 64 }).notNull(),
  contentId: uuid('content_id'),
  userId: uuid('user_id'),
  language: languageEnum('language'),
  region: varchar('region', { length: 64 }),
  metadata: jsonb('metadata').default({}),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const auditLogs = pgTable('audit_logs', {
  id: uuid('id').defaultRandom().primaryKey(),
  actorId: uuid('actor_id').references(() => users.id),
  action: varchar('action', { length: 120 }).notNull(),
  resourceType: varchar('resource_type', { length: 64 }).notNull(),
  resourceId: varchar('resource_id', { length: 120 }),
  details: jsonb('details').default({}),
  ipAddress: varchar('ip_address', { length: 64 }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const applicationSettings = pgTable('application_settings', {
  key: varchar('key', { length: 120 }).primaryKey(),
  value: jsonb('value').notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});
