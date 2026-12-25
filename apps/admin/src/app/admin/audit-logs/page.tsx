'use client';

import { useDemoAdmin } from '@/lib/demo-store';

export default function AdminAuditLogsPage() {
  const { auditLogs } = useDemoAdmin();

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-bold text-brand-purple">Audit Logs</h1>
      <p className="mt-1 text-xs text-brand-purple/70">Immutable record of demo actions in this session.</p>
      {auditLogs.length === 0 ? (
        <div className="mt-6 rounded-xl bg-brand-white p-6 text-sm text-brand-purple/75">
          No audit events recorded yet.
        </div>
      ) : (
        <div className="mt-6 space-y-2">
          {auditLogs.map((log) => (
            <div key={log.id} className="flex items-center justify-between rounded-lg bg-brand-white px-4 py-3 text-xs">
              <div>
                <strong className="text-brand-purple">{log.actor}</strong> ({log.role}) —{' '}
                <span className="font-semibold text-brand-magenta">{log.action}</span> on {log.module}
              </div>
              <span className="text-brand-purple/50">{new Date(log.timestamp).toLocaleTimeString()}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
