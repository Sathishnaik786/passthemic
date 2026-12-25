'use client';

import { useDemoAdmin } from '@/lib/demo-store';

export default function AdminSubmissionsPage() {
  const { submissions, updateSubmissionStatus } = useDemoAdmin();

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-bold text-brand-purple">Story Submissions</h1>
      <div className="mt-6 space-y-4">
        {submissions.map((s) => (
          <div key={s.id} className="rounded-xl border border-brand-purple/10 bg-brand-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-brand-magenta">{s.region} · {s.status}</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => updateSubmissionStatus(s.id, 'APPROVED')}
                  className="rounded-full bg-brand-purple px-3 py-1 text-xs font-semibold text-white"
                >
                  Approve
                </button>
                <button
                  type="button"
                  onClick={() => updateSubmissionStatus(s.id, 'REJECTED')}
                  className="rounded-full border border-brand-magenta px-3 py-1 text-xs font-semibold text-brand-magenta"
                >
                  Reject
                </button>
              </div>
            </div>
            <h2 className="mt-2 font-bold text-brand-purple">{s.title}</h2>
            <p className="mt-1 text-sm text-brand-purple/80">{s.body}</p>
            <p className="mt-2 text-xs text-brand-purple/60">Submitted by {s.submitterName} ({s.submitterEmail})</p>
          </div>
        ))}
      </div>
    </div>
  );
}
