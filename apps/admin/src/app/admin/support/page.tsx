'use client';

import { useState } from 'react';
import { useDemoAdmin } from '@/lib/demo-store';

export default function AdminSupportPage() {
  const { tickets, createTicket, closeTicket } = useDemoAdmin();
  const [subject, setSubject] = useState('');

  function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!subject.trim()) return;
    createTicket(subject.trim(), 'MEDIUM');
    setSubject('');
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="text-3xl font-bold text-brand-purple">Support Tickets</h1>
      <form onSubmit={handleCreate} className="mt-6 flex gap-3">
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="New support ticket subject..."
          className="w-full rounded-xl border border-brand-purple/20 bg-brand-white px-4 py-2.5 text-sm"
        />
        <button type="submit" className="rounded-xl bg-brand-magenta px-5 py-2.5 text-sm font-semibold text-white">
          Create
        </button>
      </form>
      <div className="mt-6 space-y-3">
        {tickets.map((t) => (
          <div key={t.id} className="flex items-center justify-between rounded-xl bg-brand-white p-4">
            <div>
              <div className="font-bold text-brand-purple">{t.subject}</div>
              <div className="text-xs text-brand-purple/60">{t.priority} · {t.status}</div>
            </div>
            {t.status !== 'CLOSED' && (
              <button
                type="button"
                onClick={() => closeTicket(t.id)}
                className="rounded-full bg-brand-purple px-3 py-1 text-xs font-semibold text-white"
              >
                Close
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
