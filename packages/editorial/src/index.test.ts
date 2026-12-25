import { describe, it, expect } from 'vitest';
import { canTransitionEditorialStatus } from './index.js';
import { getPermissionsForRoles } from '@passthemic/permissions';

describe('editorial workflow', () => {
  it('enforces valid transitions and permissions', () => {
    const journalistPerms = getPermissionsForRoles(['JOURNALIST']);
    expect(canTransitionEditorialStatus('DRAFT', 'SUBMITTED', journalistPerms).allowed).toBe(true);
    expect(canTransitionEditorialStatus('FINAL_APPROVAL', 'PUBLISHED', journalistPerms).allowed).toBe(false);

    const editorPerms = getPermissionsForRoles(['EDITOR_IN_CHIEF']);
    expect(canTransitionEditorialStatus('FINAL_APPROVAL', 'PUBLISHED', editorPerms).allowed).toBe(true);
  });
});
