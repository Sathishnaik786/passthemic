'use client';

import { useDemoAdmin } from '@/lib/demo-store';

export default function AdminUsersPage() {
  const { accounts, currentUser } = useDemoAdmin();

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-bold text-brand-purple">Users &amp; Demo Accounts</h1>
      <p className="mt-1 text-sm text-brand-purple/75">
        13 role-based demonstration accounts. Current: <strong>{currentUser.displayName}</strong>
      </p>
      <div className="mt-6 space-y-3">
        {accounts.map((u) => (
          <div key={u.id} className="flex items-center justify-between rounded-xl border border-brand-purple/10 bg-brand-white p-4">
            <div>
              <div className="font-bold text-brand-purple">{u.displayName}</div>
              <div className="text-xs text-brand-purple/70">{u.email}</div>
            </div>
            <span className="rounded-full bg-brand-magenta/10 px-3 py-1 text-xs font-semibold text-brand-magenta">
              {u.role}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
