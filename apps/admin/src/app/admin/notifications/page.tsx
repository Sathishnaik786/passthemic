'use client';

import { useDemoAdmin } from '@/lib/demo-store';

export default function AdminNotificationsPage() {
  const { notifications, markAllNotificationsRead } = useDemoAdmin();

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-brand-purple">Notifications</h1>
        {notifications.length > 0 && (
          <button
            type="button"
            onClick={markAllNotificationsRead}
            className="rounded-full border border-brand-purple/20 px-4 py-1.5 text-xs font-semibold text-brand-purple"
          >
            Mark all read
          </button>
        )}
      </div>
      {notifications.length === 0 ? (
        <div className="mt-6 rounded-xl bg-brand-white p-6 text-sm text-brand-purple/75">
          Notifications will appear here as you perform editorial actions.
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {notifications.map((n) => (
            <div key={n.id} className="rounded-xl bg-brand-white p-4">
              <div className="font-bold text-brand-purple">{n.title}</div>
              <div className="text-xs text-brand-purple/75">{n.body}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
