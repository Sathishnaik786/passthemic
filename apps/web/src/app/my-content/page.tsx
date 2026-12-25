'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Trash2 } from 'lucide-react';

interface UserPost {
  id: string;
  kind: string;
  title: string;
  body: string;
  language: string;
  createdAt: string;
}

export default function MyContentPage() {
  const [posts, setPosts] = useState<UserPost[]>([]);

  useEffect(() => {
    try {
      setPosts(JSON.parse(window.localStorage.getItem('ptm_user_posts') ?? '[]'));
    } catch {
      setPosts([]);
    }
  }, []);

  function handleDelete(id: string) {
    const next = posts.filter((p) => p.id !== id);
    setPosts(next);
    try {
      window.localStorage.setItem('ptm_user_posts', JSON.stringify(next));
    } catch {
      // Ignore
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="flex items-center justify-between">
        <h1 className="font-editorial text-3xl font-bold text-brand-purple">My Content</h1>
        <Link
          href="/create"
          className="rounded-full bg-brand-magenta px-5 py-2 text-xs font-semibold text-brand-white hover:bg-brand-purple"
        >
          + Create New
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="mt-8 rounded-xl bg-brand-white p-8 text-center text-sm text-brand-purple/75">
          No locally published content yet.
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {posts.map((p) => (
            <div key={p.id} className="flex items-start justify-between rounded-xl bg-brand-white p-5 shadow-sm">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-magenta">
                  {p.kind} · {p.language.toUpperCase()}
                </span>
                <h2 className="mt-1 font-editorial text-lg font-bold text-brand-purple">{p.title}</h2>
                <p className="mt-1 text-sm text-brand-purple/80">{p.body}</p>
              </div>
              <button
                type="button"
                onClick={() => handleDelete(p.id)}
                aria-label={`Delete ${p.title}`}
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
