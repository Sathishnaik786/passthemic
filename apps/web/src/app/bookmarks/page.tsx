'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Trash2 } from 'lucide-react';
import { MOCK_ARTICLES, type MockArticle } from '@passthemic/mock-data';

export default function BookmarksPage() {
  const [savedArticles, setSavedArticles] = useState<MockArticle[]>([]);

  useEffect(() => {
    try {
      const ids: string[] = JSON.parse(window.localStorage.getItem('ptm_bookmarks') ?? '[]');
      setSavedArticles(MOCK_ARTICLES.filter((a) => ids.includes(a.id)));
    } catch {
      setSavedArticles([]);
    }
  }, []);

  function removeBookmark(id: string) {
    const next = savedArticles.filter((a) => a.id !== id);
    setSavedArticles(next);
    try {
      window.localStorage.setItem('ptm_bookmarks', JSON.stringify(next.map((a) => a.id)));
    } catch {
      // Ignore
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="font-editorial text-3xl font-bold text-brand-purple">Saved Bookmarks</h1>
      <p className="mt-2 text-sm text-brand-purple/75">
        Your locally saved stories for quick reading.
      </p>

      {savedArticles.length === 0 ? (
        <div className="mt-8 rounded-xl bg-brand-white p-8 text-center text-sm text-brand-purple/75">
          No bookmarks yet. Open any story and click <strong>Bookmark</strong> to save it here.
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {savedArticles.map((article) => (
            <div
              key={article.id}
              className="flex items-center justify-between rounded-xl bg-brand-white p-5 shadow-sm"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-magenta">
                  {article.region.replace('_', ' ')}
                </span>
                <Link
                  href={`/news/${article.slug}`}
                  className="mt-1 block font-editorial text-lg font-bold text-brand-purple hover:text-brand-magenta"
                >
                  {article.title}
                </Link>
              </div>
              <button
                type="button"
                onClick={() => removeBookmark(article.id)}
                aria-label={`Remove ${article.title}`}
                className="rounded-lg p-2 text-brand-purple/60 hover:text-brand-magenta"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
