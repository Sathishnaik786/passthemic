'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Mic, Play, Search, X } from 'lucide-react';
import { MOCK_ARTICLES, filterMockArticles } from '@passthemic/mock-data';
import { useI18n } from '@/providers/i18n-provider';

const TRENDING_TOPICS = ['Hyderabad', 'Telangana', 'Cinema', 'Tech', 'Podcast', 'Youth'];

export function MobileExploreView({ initialQuery = '' }: { initialQuery?: string }) {
  const { dict, dir } = useI18n();
  const [q, setQ] = useState(initialQuery);

  const results = useMemo(
    () => (q.trim() ? filterMockArticles({ q: q.trim(), limit: 30 }) : []),
    [q]
  );

  const discoveryItems = useMemo(() => {
    const withImages = MOCK_ARTICLES.filter((a) => Boolean(a.featuredImage));
    const buckets = new Map<string, typeof withImages>();
    for (const item of withImages) {
      const key = item.contentType ?? 'ARTICLE';
      const list = buckets.get(key) ?? [];
      list.push(item);
      buckets.set(key, list);
    }
    const mixed: typeof withImages = [];
    const seen = new Set<string>();
    let added = true;
    while (added) {
      added = false;
      for (const list of buckets.values()) {
        const next = list.shift();
        if (next && !seen.has(next.id)) {
          seen.add(next.id);
          mixed.push(next);
          added = true;
        }
      }
    }
    return mixed;
  }, []);

  return (
    <div dir={dir} className="min-h-screen bg-[#F8F6F3] md:hidden">
      {/* Compact Search Bar */}
      <div className="sticky top-[57px] z-30 border-b border-[#281039]/10 bg-white px-3 py-2.5">
        <div className="flex items-center gap-2 rounded-full bg-[#F8F6F3] px-3 py-2">
          <Search className="h-4 w-4 shrink-0 text-[#6E5E7A]" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={dict.common.searchPlaceholder}
            className="w-full bg-transparent text-sm text-[#281039] placeholder:text-[#6E5E7A] focus:outline-none"
          />
          {q.length > 0 && (
            <button
              type="button"
              onClick={() => setQ('')}
              aria-label="Clear search"
              className="text-[#6E5E7A]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {q.trim().length > 0 ? (
        <div className="space-y-3 p-3">
          {results.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm font-bold text-[#281039]">No results for &ldquo;{q.trim()}&rdquo;</p>
              <p className="mt-1 text-xs text-[#6E5E7A]">Try another keyword, creator, or Telugu title.</p>
            </div>
          ) : (
            results.map((item) => (
              <Link
                key={item.id}
                href={`/news/${item.slug}`}
                className="block rounded-xl border border-[#281039]/10 bg-white p-4"
              >
                <p className="text-sm font-bold text-[#281039]">{item.title}</p>
                {item.summary && (
                  <p className="mt-1 line-clamp-2 text-xs text-[#6E5E7A]">{item.summary}</p>
                )}
              </Link>
            ))
          )}
        </div>
      ) : (
        <div>
          {/* Trending Hashtags */}
          <div className="flex gap-2 overflow-x-auto bg-white px-3 py-2.5">
            {TRENDING_TOPICS.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setQ(topic)}
                className="shrink-0 rounded-full bg-[#F00F68]/10 px-3 py-1 text-xs font-bold text-[#F00F68]"
              >
                #{topic}
              </button>
            ))}
          </div>

          {/* 3-Column Discovery Grid */}
          <div className="mt-0.5 grid grid-cols-3 gap-0.5">
            {discoveryItems.map((item) => {
              const isVideo = item.contentType === 'VIDEO';
              const isPodcast = item.contentType === 'PODCAST';
              return (
                <Link
                  key={item.id}
                  href={`/news/${item.slug}`}
                  className="relative aspect-square bg-[#12081B]"
                >
                  <img
                    src={item.featuredImage}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  {(isVideo || isPodcast) && (
                    <span className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#281039]/80 text-white">
                      {isVideo ? <Play className="h-3 w-3" /> : <Mic className="h-3 w-3" />}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
