'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { MOCK_ARTICLES } from '@passthemic/mock-data';
import { ContentCard } from '@/components/ContentCard';
import { useI18n } from '@/providers/i18n-provider';

const REGIONS = [
  { key: 'ALL', label: 'All' },
  { key: 'HYDERABAD', label: 'Hyderabad' },
  { key: 'TELANGANA', label: 'Telangana' },
  { key: 'ANDHRA_PRADESH', label: 'Andhra Pradesh' },
];

export function MobileNewsView() {
  const { dict, dir } = useI18n();
  const [region, setRegion] = useState('ALL');
  const [q, setQ] = useState('');

  const items = useMemo(() => {
    const query = q.trim().toLowerCase();
    return MOCK_ARTICLES.filter((a) => {
      if (a.contentType === 'VIDEO' || a.contentType === 'PODCAST') return false;
      if (region !== 'ALL' && a.region !== region) return false;
      if (query && !a.title.toLowerCase().includes(query)) return false;
      return true;
    }).slice(0, 20);
  }, [q, region]);

  return (
    <div dir={dir} className="space-y-3 bg-[#F8F6F3] px-3 py-3 md:hidden">
      <h1 className="font-editorial text-xl font-extrabold text-[#281039]">
        {dict.news.title}
      </h1>

      <div className="flex items-center gap-2 rounded-xl border border-[#281039]/15 bg-white px-3 py-2">
        <Search className="h-4 w-4 text-[#6E5E7A]" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={dict.common.searchPlaceholder}
          className="w-full bg-transparent text-sm text-[#281039] placeholder:text-[#6E5E7A] focus:outline-none"
        />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {REGIONS.map((r) => {
          const active = region === r.key;
          return (
            <button
              key={r.key}
              type="button"
              onClick={() => setRegion(r.key)}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
                active
                  ? 'border-[#F00F68] bg-[#F00F68] text-white'
                  : 'border-[#281039]/15 bg-white text-[#281039]'
              }`}
            >
              {r.label}
            </button>
          );
        })}
      </div>

      {items.length === 0 ? (
        <p className="py-10 text-center text-sm text-[#6E5E7A]">{dict.news.noArticles}</p>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <ContentCard key={item.id} item={item} basePath="/news" />
          ))}
        </div>
      )}
    </div>
  );
}
