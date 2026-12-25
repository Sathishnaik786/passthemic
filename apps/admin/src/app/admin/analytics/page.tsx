export default function AdminAnalyticsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-bold text-brand-purple">Analytics &amp; Reporting</h1>
      <p className="mt-2 text-sm text-brand-purple/75">
        Real-time database-backed readership, engagement, and regional performance metrics.
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-brand-purple/10 bg-brand-white p-6">
          <div className="text-xs font-semibold uppercase text-brand-magenta">Data Source</div>
          <div className="mt-2 text-lg font-bold text-brand-purple">PostgreSQL Analytics Events</div>
          <p className="mt-1 text-xs text-brand-purple/70">
            Connected to /api/v1/analytics/summary &amp; /api/v1/analytics/export
          </p>
        </div>
      </div>
    </div>
  );
}
