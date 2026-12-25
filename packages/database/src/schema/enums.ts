import { pgEnum } from 'drizzle-orm/pg-core';

export const languageEnum = pgEnum('language', ['en', 'te']);

export const contentTypeEnum = pgEnum('content_type', [
  'NEWS',
  'CONVERSATION',
  'INTERVIEW',
  'HUMAN_INTEREST',
  'PEOPLE_PROFILE',
  'PERSPECTIVE',
  'UNFILTERED',
  'VIDEO',
  'PODCAST',
  'ANNOUNCEMENT',
]);

export const editorialStatusEnum = pgEnum('editorial_status', [
  'DRAFT',
  'SUBMITTED',
  'FACT_CHECK',
  'EDITOR_REVIEW',
  'TRANSLATION',
  'FINAL_APPROVAL',
  'SCHEDULED',
  'PUBLISHED',
  'REVISION_REQUESTED',
  'REJECTED',
  'ARCHIVED',
  'UNPUBLISHED',
]);

export const translationStatusEnum = pgEnum('translation_status', [
  'DRAFT',
  'TRANSLATION_ASSIGNED',
  'TRANSLATION_IN_PROGRESS',
  'TRANSLATION_REVIEW',
  'APPROVED',
  'PUBLISHED',
]);

export const regionEnum = pgEnum('region', [
  'HYDERABAD',
  'TELANGANA',
  'ANDHRA_PRADESH',
  'NATIONAL',
  'GLOBAL',
]);

export const userStatusEnum = pgEnum('user_status', ['ACTIVE', 'SUSPENDED', 'PENDING_VERIFICATION']);

export const mediaTypeEnum = pgEnum('media_type', ['IMAGE', 'VIDEO', 'AUDIO', 'DOCUMENT']);

export const submissionStatusEnum = pgEnum('submission_status', [
  'PENDING',
  'UNDER_REVIEW',
  'APPROVED',
  'REJECTED',
]);
