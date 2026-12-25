'use client';

import { useState } from 'react';
import { MOCK_ARTICLES } from '@passthemic/mock-data';
import { ContentCard } from '@/components/ContentCard';
import { useI18n } from '@/providers/i18n-provider';

const CATEGORIES = [
  { key: 'ALL', label: 'Latest' },
  { key: 'HYDERABAD', label: 'Hyderabad' },
  { key: 'TELANGANA', label: 'Telangana' },
  { key: 'ANDHRA_PRADESH', label: 'Andhra Pradesh' },
];

export function MobileHomeFeed() {
  const { dict } = useI18n();
  const [region, setRegion] = useState('ALL');

  const filtered =
    region === 'ALL'
      ? MOCK_ARTICLES.slice(0, 12)
      : MOCK_ARTICLES.filter((a) => a.region === region).slice(0, 12);

  const lead = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div className="space-y-4 px-3 py-3 md:hidden">
      {/* Regional Filter Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {CATEGORIES.map((cat) => {
          const active = region === cat.key;
          return (
            <button
              key={cat.key}
              type="button"
              onClick={() => setRegion(cat.key)}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                active
                  ? 'border-[#F00F68] bg-[#F00F68] text-white'
                  : 'border-[#281039]/15 bg-[#F8F6F3] text-[#281039]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Lead Story */}
      {lead && <ContentCard item={lead} basePath="/news" />}

      {/* Latest Stories */}
      {rest.length > 0 && (
        <div className="space-y-3 pt-1">
          <h2 className="font-editorial text-base font-bold text-[#281039]">
            {dict.home.latestStories}
          </h2>
          <div className="space-y-3">
            {rest.map((item) => (
              <ContentCard key={item.id} item={item} basePath="/news" />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
