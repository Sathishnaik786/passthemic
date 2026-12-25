export type AdminRoleKey =
  | 'SUPER_ADMIN'
  | 'EDITOR_IN_CHIEF'
  | 'MANAGING_EDITOR'
  | 'SECTION_EDITOR'
  | 'REPORTER'
  | 'TRANSLATOR'
  | 'FACT_CHECKER'
  | 'VIDEO_EDITOR'
  | 'MODERATOR'
  | 'MARKETING_MANAGER'
  | 'ANALYST'
  | 'SUPPORT_AGENT'
  | 'READER';

export interface AdminDemoAccount {
  id: string;
  displayName: string;
  email: string;
  role: AdminRoleKey;
  section?: string;
  active: boolean;
}

export const DEMO_PASSWORD = 'Welcome#321';

export const ADMIN_DEMO_ACCOUNTS: AdminDemoAccount[] = [
  { id: 'u-admin', displayName: 'Sathish Kumar', email: 'admin@passthemic.in', role: 'SUPER_ADMIN', active: true },
  { id: 'u-editor', displayName: 'Lakshmi Narayana', email: 'editor@passthemic.in', role: 'EDITOR_IN_CHIEF', active: true },
  { id: 'u-fact', displayName: 'Srinivasulu K', email: 'factcheck@passthemic.in', role: 'FACT_CHECKER', active: true },
  { id: 'u-journalist', displayName: 'Meghana Reddy', email: 'journalist@passthemic.in', role: 'REPORTER', active: true },
  { id: 'u-contrib', displayName: 'Karthikeya Varma', email: 'contributor@passthemic.in', role: 'REPORTER', active: true },
  { id: 'u-reader', displayName: 'Ananya Rao', email: 'reader@passthemic.in', role: 'READER', active: true },
  { id: 'acc-1', displayName: 'Super Admin', email: 'superadmin@passthemic.demo', role: 'SUPER_ADMIN', active: true },
  { id: 'acc-2', displayName: 'Editor-in-Chief', email: 'editorchief@passthemic.demo', role: 'EDITOR_IN_CHIEF', active: true },
  { id: 'acc-3', displayName: 'Managing Editor', email: 'managingeditor@passthemic.demo', role: 'MANAGING_EDITOR', active: true },
  { id: 'acc-4', displayName: 'Section Editor', email: 'sectioneditor@passthemic.demo', role: 'SECTION_EDITOR', section: 'HYDERABAD', active: true },
  { id: 'acc-5', displayName: 'Reporter', email: 'reporter@passthemic.demo', role: 'REPORTER', active: true },
  { id: 'acc-6', displayName: 'Translator', email: 'translator@passthemic.demo', role: 'TRANSLATOR', active: true },
  { id: 'acc-7', displayName: 'Fact Checker', email: 'factchecker@passthemic.demo', role: 'FACT_CHECKER', active: true },
  { id: 'acc-8', displayName: 'Video Editor', email: 'videoeditor@passthemic.demo', role: 'VIDEO_EDITOR', active: true },
  { id: 'acc-9', displayName: 'Moderator', email: 'moderator@passthemic.demo', role: 'MODERATOR', active: true },
  { id: 'acc-10', displayName: 'Marketing Manager', email: 'marketing@passthemic.demo', role: 'MARKETING_MANAGER', active: true },
  { id: 'acc-11', displayName: 'Analyst', email: 'analyst@passthemic.demo', role: 'ANALYST', active: true },
  { id: 'acc-12', displayName: 'Support Agent', email: 'support@passthemic.demo', role: 'SUPPORT_AGENT', active: true },
  { id: 'acc-13', displayName: 'Reader', email: 'reader@passthemic.demo', role: 'READER', active: true },
];

export const DEFAULT_ROLE_PERMISSIONS: Record<AdminRoleKey, string[]> = {
  SUPER_ADMIN: ['*'],
  EDITOR_IN_CHIEF: [
    'dashboard.view', 'content.view', 'content.create', 'content.edit', 'content.delete',
    'content.review', 'content.approve', 'content.publish', 'translations.manage',
    'factcheck.manage', 'submissions.manage', 'analytics.view', 'audit_logs.view',
  ],
  MANAGING_EDITOR: [
    'dashboard.view', 'content.view', 'content.create', 'content.edit', 'content.review',
    'content.approve', 'content.publish', 'translations.manage', 'submissions.manage', 'analytics.view',
  ],
  SECTION_EDITOR: ['dashboard.view', 'content.view', 'content.create', 'content.edit', 'content.review', 'submissions.manage'],
  REPORTER: ['dashboard.view', 'content.view', 'content.create', 'content.edit', 'content.submit'],
  TRANSLATOR: ['dashboard.view', 'content.view', 'translations.manage'],
  FACT_CHECKER: ['dashboard.view', 'content.view', 'factcheck.manage'],
  VIDEO_EDITOR: ['dashboard.view', 'content.view', 'content.create', 'content.edit'],
  MODERATOR: ['dashboard.view', 'moderation.manage'],
  MARKETING_MANAGER: ['dashboard.view', 'advertisements.manage', 'sponsorships.manage', 'analytics.view'],
  ANALYST: ['dashboard.view', 'analytics.view', 'analytics.export'],
  SUPPORT_AGENT: ['dashboard.view', 'support.manage', 'users.view'],
  READER: ['dashboard.view'],
};

export const ROUTE_PERMISSIONS: Record<string, string> = {
  '/admin/dashboard': 'dashboard.view',
  '/admin/content': 'content.view',
  '/admin/content/create': 'content.create',
  '/admin/editorial-workflow': 'content.review',
  '/admin/editorial/translations': 'translations.manage',
  '/admin/fact-checking': 'factcheck.manage',
  '/admin/submissions': 'submissions.manage',
  '/admin/users': 'users.view',
  '/admin/roles': 'roles.manage',
  '/admin/permissions': 'permissions.manage',
  '/admin/advertisements': 'advertisements.manage',
  '/admin/moderation': 'moderation.manage',
  '/admin/analytics': 'analytics.view',
  '/admin/support': 'support.manage',
  '/admin/audit-logs': 'audit_logs.view',
  '/admin/settings': 'settings.manage',
  '/admin/notifications': 'dashboard.view',
  '/admin/profile': 'dashboard.view',
};

export function hasPermission(
  role: AdminRoleKey,
  permission: string,
  overrides: Record<string, string[]> = DEFAULT_ROLE_PERMISSIONS,
): boolean {
  const perms = overrides[role] ?? DEFAULT_ROLE_PERMISSIONS[role] ?? [];
  return perms.includes('*') || perms.includes(permission);
}

export function canAccessRoute(
  role: AdminRoleKey,
  route: string,
  overrides: Record<string, string[]> = DEFAULT_ROLE_PERMISSIONS,
): boolean {
  const req = ROUTE_PERMISSIONS[route];
  if (!req) return true;
  return hasPermission(role, req, overrides);
}
