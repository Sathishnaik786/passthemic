'use client';

import { useDemoAuth } from '@/providers/demo-auth-provider';

export default function SettingsPage() {
  const { language, setLanguage, isAuthenticated, logout } = useDemoAuth();

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="font-editorial text-3xl font-bold text-brand-purple">Settings</h1>
      <div className="mt-6 space-y-6 rounded-2xl bg-brand-white p-6 shadow-sm">
        <div>
          <h2 className="font-editorial text-base font-bold text-brand-purple">Preferred Language</h2>
          <div className="mt-3 flex gap-3">
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`rounded-full px-4 py-2 text-xs font-semibold ${
                language === 'en' ? 'bg-brand-purple text-brand-white' : 'border border-brand-purple/20 text-brand-purple'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLanguage('te')}
              className={`rounded-full px-4 py-2 text-xs font-semibold ${
                language === 'te' ? 'bg-brand-purple text-brand-white' : 'border border-brand-purple/20 text-brand-purple'
              }`}
            >
              తెలుగు (Telugu)
            </button>
          </div>
        </div>

        {isAuthenticated && (
          <div className="border-t border-brand-purple/10 pt-4">
            <button
              type="button"
              onClick={logout}
              className="rounded-full border border-brand-magenta px-5 py-2 text-xs font-semibold text-brand-magenta hover:bg-brand-magenta hover:text-brand-white"
            >
              Sign Out
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
