'use client';

import { useState } from 'react';
import { useDemoAdmin } from '@/lib/demo-store';

export default function AdminProfilePage() {
  const { currentUser } = useDemoAdmin();
  const [displayName, setDisplayName] = useState(currentUser.displayName);
  const [saved, setSaved] = useState(false);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="text-3xl font-bold text-brand-purple">My Profile</h1>
      <p className="mt-1 text-sm text-brand-purple/75">
        Manage your editorial profile and account details.
      </p>

      <form onSubmit={handleSave} className="mt-6 space-y-4 rounded-xl border border-brand-purple/10 bg-brand-white p-6">
        <div>
          <label className="block text-xs font-semibold text-brand-purple">Full Name</label>
          <input
            type="text"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="mt-1 w-full rounded-lg border border-brand-purple/20 px-4 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-brand-purple">Email</label>
          <input
            type="email"
            disabled
            value={currentUser.email}
            className="mt-1 w-full rounded-lg border border-brand-purple/10 bg-brand-ivory px-4 py-2 text-sm text-brand-purple/70"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-brand-purple">Assigned Role</label>
          <div className="mt-1 inline-block rounded-full bg-brand-magenta/10 px-3 py-1 text-xs font-semibold text-brand-magenta">
            {currentUser.role.replace(/_/g, ' ')}
          </div>
        </div>
        <button
          type="submit"
          className="rounded-full bg-brand-magenta px-6 py-2 text-xs font-semibold text-white hover:bg-brand-purple"
        >
          Save Changes
        </button>
        {saved && <span className="ml-3 text-xs font-semibold text-brand-purple">Profile updated.</span>}
      </form>
    </div>
  );
}
