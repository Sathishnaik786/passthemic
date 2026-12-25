import type { EditorialStatus, TranslationStatus } from '@passthemic/types';
import type { PermissionName } from '@passthemic/permissions';

const EDITORIAL_TRANSITIONS: Record<EditorialStatus, readonly EditorialStatus[]> = {
  DRAFT: ['SUBMITTED', 'ARCHIVED'],
  SUBMITTED: ['FACT_CHECK', 'REVISION_REQUESTED', 'REJECTED'],
  FACT_CHECK: ['EDITOR_REVIEW', 'REVISION_REQUESTED', 'REJECTED'],
  EDITOR_REVIEW: ['TRANSLATION', 'FINAL_APPROVAL', 'REVISION_REQUESTED', 'REJECTED'],
  TRANSLATION: ['FINAL_APPROVAL', 'REVISION_REQUESTED'],
  FINAL_APPROVAL: ['SCHEDULED', 'PUBLISHED', 'REVISION_REQUESTED', 'REJECTED'],
  SCHEDULED: ['PUBLISHED', 'UNPUBLISHED', 'ARCHIVED'],
  PUBLISHED: ['UNPUBLISHED', 'ARCHIVED'],
  REVISION_REQUESTED: ['DRAFT', 'SUBMITTED', 'ARCHIVED'],
  REJECTED: ['ARCHIVED'],
  ARCHIVED: ['DRAFT'],
  UNPUBLISHED: ['DRAFT', 'PUBLISHED', 'ARCHIVED'],
};

const TRANSITION_REQUIRED_PERMISSION: Partial<Record<EditorialStatus, PermissionName>> = {
  SUBMITTED: 'articles.submit',
  FACT_CHECK: 'articles.fact_check',
  EDITOR_REVIEW: 'articles.review',
  TRANSLATION: 'articles.review',
  FINAL_APPROVAL: 'articles.approve',
  SCHEDULED: 'articles.schedule',
  PUBLISHED: 'articles.publish',
  UNPUBLISHED: 'articles.publish',
  REVISION_REQUESTED: 'articles.review',
  REJECTED: 'articles.review',
};

export function canTransitionEditorialStatus(
  from: EditorialStatus,
  to: EditorialStatus,
  userPermissions: readonly string[],
): { allowed: boolean; reason?: string } {
  const allowedTargets = EDITORIAL_TRANSITIONS[from];
  if (!allowedTargets?.includes(to)) {
    return { allowed: false, reason: `Invalid editorial transition from ${from} to ${to}` };
  }
  const requiredPerm = TRANSITION_REQUIRED_PERMISSION[to];
  if (requiredPerm && !userPermissions.includes(requiredPerm)) {
    return { allowed: false, reason: `Missing required permission: ${requiredPerm}` };
  }
  return { allowed: true };
}

const TRANSLATION_TRANSITIONS: Record<TranslationStatus, readonly TranslationStatus[]> = {
  DRAFT: ['TRANSLATION_ASSIGNED'],
  TRANSLATION_ASSIGNED: ['TRANSLATION_IN_PROGRESS'],
  TRANSLATION_IN_PROGRESS: ['TRANSLATION_REVIEW'],
  TRANSLATION_REVIEW: ['APPROVED', 'TRANSLATION_IN_PROGRESS'],
  APPROVED: ['PUBLISHED'],
  PUBLISHED: [],
};

export function canTransitionTranslationStatus(
  from: TranslationStatus,
  to: TranslationStatus,
): boolean {
  return TRANSLATION_TRANSITIONS[from]?.includes(to) ?? false;
}
