import { describe, it, expect } from 'vitest';
import { getPermissionsForRoles, hasPermission } from './index.js';

describe('permissions', () => {
  it('evaluates role permissions accurately', () => {
    const readerPerms = getPermissionsForRoles(['READER']);
    expect(hasPermission(readerPerms, 'articles.read')).toBe(true);
    expect(hasPermission(readerPerms, 'articles.publish')).toBe(false);

    const editorPerms = getPermissionsForRoles(['EDITOR_IN_CHIEF']);
    expect(hasPermission(editorPerms, 'articles.publish')).toBe(true);
    expect(hasPermission(editorPerms, 'roles.manage')).toBe(false);
  });
});
