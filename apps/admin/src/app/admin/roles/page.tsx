import { ROLES, ROLE_PERMISSION_MAP } from '@passthemic/permissions';

export default function AdminRolesPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-bold text-brand-purple">RBAC Roles &amp; Permissions</h1>
      <p className="mt-2 text-sm text-brand-purple/75">
        15 system roles with granular backend-enforced permissions.
      </p>
      <div className="mt-8 space-y-4">
        {ROLES.map((role) => (
          <div key={role} className="rounded-xl border border-brand-purple/10 bg-brand-white p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-brand-purple">{role.replace(/_/g, ' ')}</h2>
              <span className="rounded-full bg-brand-magenta/10 px-3 py-1 text-xs font-semibold text-brand-magenta">
                {ROLE_PERMISSION_MAP[role].length} permissions
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {ROLE_PERMISSION_MAP[role].map((perm) => (
                <span
                  key={perm}
                  className="rounded bg-brand-ivory px-2 py-0.5 text-xs text-brand-purple/80"
                >
                  {perm}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
