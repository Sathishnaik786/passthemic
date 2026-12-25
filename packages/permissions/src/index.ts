export const ROLES = [
  'SUPER_ADMIN',
  'EDITOR_IN_CHIEF',
  'MANAGING_EDITOR',
  'SECTION_EDITOR',
  'JOURNALIST',
  'TRANSLATOR',
  'TRANSLATION_REVIEWER',
  'FACT_CHECKER',
  'VIDEO_PODCAST_EDITOR',
  'MODERATOR',
  'MARKETING_MANAGER',
  'ANALYST',
  'SUPPORT_EXECUTIVE',
  'READER',
  'CONTRIBUTOR',
] as const;

export type RoleName = (typeof ROLES)[number];

export const PERMISSIONS = [
  'dashboard.view',
  'articles.create',
  'articles.read',
  'articles.update',
  'articles.delete',
  'articles.submit',
  'articles.fact_check',
  'articles.review',
  'articles.approve',
  'articles.publish',
  'articles.schedule',
  'categories.manage',
  'tags.manage',
  'media.manage',
  'translations.create',
  'translations.review',
  'translations.publish',
  'submissions.review',
  'submissions.approve',
  'submissions.reject',
  'users.view',
  'users.create',
  'users.update',
  'users.suspend',
  'roles.manage',
  'permissions.manage',
  'analytics.view',
  'analytics.export',
  'notifications.manage',
  'advertisements.manage',
  'enquiries.manage',
  'audit_logs.view',
  'settings.manage',
  'comments.moderate',
] as const;

export type PermissionName = (typeof PERMISSIONS)[number];

export const ROLE_PERMISSION_MAP: Record<RoleName, readonly PermissionName[]> = {
  SUPER_ADMIN: PERMISSIONS,
  EDITOR_IN_CHIEF: [
    'dashboard.view',
    'articles.create',
    'articles.read',
    'articles.update',
    'articles.delete',
    'articles.submit',
    'articles.fact_check',
    'articles.review',
    'articles.approve',
    'articles.publish',
    'articles.schedule',
    'categories.manage',
    'tags.manage',
    'media.manage',
    'translations.create',
    'translations.review',
    'translations.publish',
    'submissions.review',
    'submissions.approve',
    'submissions.reject',
    'users.view',
    'analytics.view',
    'analytics.export',
    'audit_logs.view',
    'comments.moderate',
  ],
  MANAGING_EDITOR: [
    'dashboard.view',
    'articles.create',
    'articles.read',
    'articles.update',
    'articles.submit',
    'articles.review',
    'articles.approve',
    'articles.publish',
    'articles.schedule',
    'categories.manage',
    'tags.manage',
    'media.manage',
    'translations.review',
    'submissions.review',
    'submissions.approve',
    'submissions.reject',
    'analytics.view',
    'comments.moderate',
  ],
  SECTION_EDITOR: [
    'dashboard.view',
    'articles.create',
    'articles.read',
    'articles.update',
    'articles.submit',
    'articles.review',
    'media.manage',
    'submissions.review',
  ],
  JOURNALIST: ['dashboard.view', 'articles.create', 'articles.read', 'articles.update', 'articles.submit', 'media.manage'],
  TRANSLATOR: ['dashboard.view', 'articles.read', 'translations.create'],
  TRANSLATION_REVIEWER: ['dashboard.view', 'articles.read', 'translations.review', 'translations.publish'],
  FACT_CHECKER: ['dashboard.view', 'articles.read', 'articles.fact_check'],
  VIDEO_PODCAST_EDITOR: ['dashboard.view', 'articles.create', 'articles.read', 'articles.update', 'articles.submit', 'media.manage'],
  MODERATOR: ['dashboard.view', 'comments.moderate', 'submissions.review'],
  MARKETING_MANAGER: ['dashboard.view', 'advertisements.manage', 'analytics.view', 'notifications.manage'],
  ANALYST: ['dashboard.view', 'analytics.view', 'analytics.export'],
  SUPPORT_EXECUTIVE: ['dashboard.view', 'enquiries.manage', 'users.view'],
  READER: ['articles.read'],
  CONTRIBUTOR: ['articles.create', 'articles.read', 'articles.submit'],
};

export function hasPermission(userPermissions: readonly string[], required: PermissionName): boolean {
  return userPermissions.includes(required);
}

export function hasAnyPermission(userPermissions: readonly string[], required: readonly PermissionName[]): boolean {
  return required.some((perm) => userPermissions.includes(perm));
}

export function getPermissionsForRoles(roles: readonly RoleName[]): PermissionName[] {
  const set = new Set<PermissionName>();
  for (const role of roles) {
    const perms = ROLE_PERMISSION_MAP[role];
    if (perms) {
      for (const p of perms) set.add(p);
    }
  }
  return Array.from(set);
}
