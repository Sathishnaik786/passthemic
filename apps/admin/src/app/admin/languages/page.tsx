'use client';

import { useState } from 'react';
import {
  DEFAULT_LOCALE,
  SUPPORTED_LOCALES,
  getDictionary,
  type SupportedLocale,
} from '@passthemic/i18n';
import { MOCK_ARTICLES } from '@passthemic/mock-data';

export default function AdminLanguagesPage() {
  const [defaultLocale, setDefaultLocale] = useState<SupportedLocale>(DEFAULT_LOCALE);
  const [enabled, setEnabled] = useState<Record<SupportedLocale, boolean>>({
    'en-IN': true,
    'hi-IN': true,
    'te-IN': true,
    ar: true,
  });
  const [approvedIds, setApprovedIds] = useState<Record<string, boolean>>({});

  const locales = Object.values(SUPPORTED_LOCALES);
  const previewDict = getDictionary(defaultLocale);

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold text-[#281039]">Language Management</h1>
        <p className="text-sm text-gray-600">
          Configure supported locales, default language, translation coverage, and editorial review.
        </p>
      </div>

      <section className="rounded-xl border bg-white p-5 shadow-sm">
        <h2 className="mb-3 text-lg font-semibold text-[#281039]">Supported Languages</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {locales.map((loc) => (
            <div
              key={loc.code}
              className="flex items-center justify-between rounded-lg border p-3"
            >
              <div>
                <p className="font-semibold text-[#281039]">
                  {loc.nativeName} ({loc.name})
                </p>
                <p className="text-xs text-gray-500">
                  Code: {loc.code} · Direction: {loc.rtl ? 'RTL' : 'LTR'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDefaultLocale(loc.code)}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                    defaultLocale === loc.code
                      ? 'bg-[#281039] text-white'
                      : 'border text-gray-700'
                  }`}
                >
                  {defaultLocale === loc.code ? 'Default' : 'Set Default'}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setEnabled((prev) => ({ ...prev, [loc.code]: !prev[loc.code] }))
                  }
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                    enabled[loc.code]
                      ? 'bg-[#F00F68] text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {enabled[loc.code] ? 'Enabled' : 'Disabled'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border bg-white p-5 shadow-sm">
        <h2 className="mb-3 text-lg font-semibold text-[#281039]">
          Dictionary Preview ({defaultLocale})
        </h2>
        <div className="flex flex-wrap gap-2 text-xs">
          {Object.entries(previewDict.navigation).map(([k, v]) => (
            <span key={k} className="rounded-full bg-[#F8F6F3] px-3 py-1 font-medium text-[#281039]">
              {k}: {v}
            </span>
          ))}
        </div>
      </section>

      <section className="rounded-xl border bg-white p-5 shadow-sm">
        <h2 className="mb-3 text-lg font-semibold text-[#281039]">
          Editorial Content Translations
        </h2>
        <div className="space-y-2">
          {MOCK_ARTICLES.slice(0, 6).map((article) => {
            const isApproved = !!approvedIds[article.id];
            return (
              <div
                key={article.id}
                className="flex items-center justify-between rounded-lg border p-3"
              >
                <div className="min-w-0 flex-1 pr-4">
                  <p className="truncate text-sm font-semibold text-[#281039]">{article.title}</p>
                  <p className="text-xs text-gray-500">
                    {article.region} · {article.contentType}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setApprovedIds((prev) => ({ ...prev, [article.id]: !prev[article.id] }))
                  }
                  className={`rounded-md px-3 py-1 text-xs font-semibold ${
                    isApproved
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#281039] text-white'
                  }`}
                >
                  {isApproved ? 'Approved' : 'Approve Translation'}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
