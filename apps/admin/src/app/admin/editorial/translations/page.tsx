export default function AdminTranslationsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-bold text-brand-purple">Translation Review Queue</h1>
      <p className="mt-2 text-sm text-brand-purple/75">
        Manage English (en) and Telugu (te) translations. Machine translations are never
        auto-published.
      </p>
      <div className="mt-8 rounded-xl border border-brand-purple/10 bg-brand-white p-6 text-sm text-brand-purple/80">
        Workflow: DRAFT → TRANSLATION_ASSIGNED → TRANSLATION_IN_PROGRESS → TRANSLATION_REVIEW →
        APPROVED → PUBLISHED
      </div>
    </div>
  );
}
