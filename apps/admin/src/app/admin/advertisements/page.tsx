export default function AdminAdvertisementsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-bold text-brand-purple">Advertising &amp; Sponsorships</h1>
      <p className="mt-2 text-sm text-brand-purple/75">
        Manage ad placements, campaign approvals, and clearly labeled sponsorships.
      </p>
      <div className="mt-8 rounded-xl border border-brand-purple/10 bg-brand-white p-6 text-sm text-brand-purple/80">
        Campaign Lifecycle: DRAFT → PENDING_APPROVAL → APPROVED → SCHEDULED → ACTIVE → PAUSED →
        COMPLETED → ARCHIVED
      </div>
    </div>
  );
}
