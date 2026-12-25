'use client';

import { useDemoAdmin } from '@/lib/demo-store';

export default function AdminModerationPage() {
  const { reports, resolveReport } = useDemoAdmin();

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-bold text-brand-purple">Moderation Queue</h1>
      {reports.length === 0 ? (
        <div className="mt-6 rounded-xl bg-brand-white p-6 text-sm text-brand-purple/75">
          No reported content or comments in this demo session.
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {reports.map((r) => (
            <div key={r.id} className="flex items-center justify-between rounded-xl bg-brand-white p-4">
              <div>
                <div className="font-bold text-brand-purple">{r.targetTitle}</div>
                <div className="text-xs text-brand-purple/70">{r.reason} · {r.status}</div>
              </div>
              <button
                type="button"
                onClick={() => resolveReport(r.id, 'RESOLVED')}
                className="rounded-full bg-brand-purple px-4 py-1.5 text-xs font-semibold text-white"
              >
                Resolve
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
