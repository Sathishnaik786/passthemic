'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Trash2 } from 'lucide-react';
import { useDemoAdmin } from '@/lib/demo-store';
import type { EditorialStatus } from '@passthemic/types';

const STATUSES: EditorialStatus[] = [
  'DRAFT',
  'SUBMITTED',
  'FACT_CHECK',
  'EDITOR_REVIEW',
  'FINAL_APPROVAL',
  'SCHEDULED',
  'PUBLISHED',
  'REJECTED',
  'ARCHIVED',
];

export default function AdminContentPage() {
  const { articles, updateStatus, deleteArticle } = useDemoAdmin();
  const [query, setQuery] = useState('');
  const [langFilter, setLangFilter] = useState<'ALL' | 'en' | 'te'>('ALL');

  const filtered = articles.filter((a) => {
    if (langFilter !== 'ALL' && a.language !== langFilter) return false;
    if (query && !a.title.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <div className="flex items-center justify-between">
        <div>
          <Link href="/admin/dashboard" className="text-xs font-semibold text-brand-magenta hover:underline">
            ← Back to Dashboard
          </Link>
          <h1 className="mt-1 text-3xl font-bold text-brand-purple">Content Library</h1>
        </div>
        <Link
          href="/admin/content/create"
          className="rounded-full bg-brand-magenta px-5 py-2 text-sm font-semibold text-brand-white hover:bg-brand-purple"
        >
          + New Article
        </Link>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search articles..."
          className="w-full max-w-sm rounded-lg border border-brand-purple/20 bg-brand-white px-4 py-2 text-sm"
        />
        <select
          value={langFilter}
          onChange={(e) => setLangFilter(e.target.value as 'ALL' | 'en' | 'te')}
          className="rounded-lg border border-brand-purple/20 bg-brand-white px-3 py-2 text-sm"
        >
          <option value="ALL">All Languages</option>
          <option value="en">English (en)</option>
          <option value="te">Telugu (te)</option>
        </select>
      </div>

      <div className="mt-6 space-y-3">
        {filtered.map((article) => (
          <div
            key={article.id}
            className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-brand-purple/10 bg-brand-white p-4"
          >
            <div>
              <div className="text-xs font-semibold text-brand-magenta">
                {article.contentType} · {article.language.toUpperCase()} · {article.region}
              </div>
              <div className="mt-1 font-bold text-brand-purple">{article.title}</div>
              <div className="text-xs text-brand-purple/60">By {article.authorName}</div>
            </div>

            <div className="flex items-center gap-3">
              <select
                value={article.status}
                onChange={(e) => updateStatus(article.id, e.target.value as EditorialStatus)}
                aria-label={`Status for ${article.title}`}
                className="rounded-lg border border-brand-purple/20 bg-brand-ivory px-3 py-1.5 text-xs font-semibold text-brand-purple"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => deleteArticle(article.id)}
                aria-label={`Delete ${article.title}`}
                className="rounded-lg p-2 text-brand-purple/60 hover:bg-brand-ivory hover:text-brand-magenta"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
