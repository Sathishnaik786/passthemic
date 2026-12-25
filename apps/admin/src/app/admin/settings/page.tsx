'use client';

import { useDemoAdmin } from '@/lib/demo-store';

export default function AdminSettingsPage() {
  const { resetDemoData } = useDemoAdmin();

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="text-3xl font-bold text-brand-purple">Platform Settings</h1>
      <div className="mt-6 space-y-4 rounded-xl bg-brand-white p-6">
        <div className="text-sm text-brand-purple">
          <strong>Platform:</strong> PASS THE MIC (Prototype Mode)
        </div>
        <div className="text-sm text-brand-purple">
          <strong>Brand Tokens:</strong> #281039 · #F00F68 · #F8F6F3 · #FFFFFF
        </div>
        <button
          type="button"
          onClick={resetDemoData}
          className="rounded-full bg-brand-magenta px-5 py-2 text-xs font-semibold text-white hover:bg-brand-purple"
        >
          Reset All Demo Data
        </button>
      </div>
    </div>
  );
}
