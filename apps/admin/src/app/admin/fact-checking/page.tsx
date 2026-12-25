'use client';

import { useDemoAdmin } from '@/lib/demo-store';

export default function AdminFactCheckingPage() {
  const { articles, updateStatus } = useDemoAdmin();
  const queue = articles.filter((a) => a.status === 'SUBMITTED' || a.status === 'FACT_CHECK');

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-bold text-brand-purple">Fact-Checking Queue</h1>
      {queue.length === 0 ? (
        <div className="mt-6 rounded-xl bg-brand-white p-6 text-sm text-brand-purple/75">
          No articles currently awaiting fact-checking.
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {queue.map((a) => (
            <div key={a.id} className="flex items-center justify-between rounded-xl bg-brand-white p-4">
              <div>
                <div className="font-bold text-brand-purple">{a.title}</div>
                <div className="text-xs text-brand-purple/60">Status: {a.status}</div>
              </div>
              <button
                type="button"
                onClick={() => updateStatus(a.id, 'EDITOR_REVIEW')}
                className="rounded-full bg-brand-magenta px-4 py-1.5 text-xs font-semibold text-white"
              >
                Verify &amp; Forward
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
