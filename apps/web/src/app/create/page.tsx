'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useDemoAuth } from '@/providers/demo-auth-provider';
import { YouTubePlayer } from '@/components/YouTubePlayer';

export default function CreateContentPage() {
  const { isAuthenticated, user } = useDemoAuth();
  const [kind, setKind] = useState<'POST' | 'ARTICLE' | 'VIDEO' | 'NEWS_TIP'>('POST');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [language, setLanguage] = useState<'en' | 'te'>('en');
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="font-editorial text-2xl font-bold text-brand-purple">Sign In Required</h1>
        <p className="mt-2 text-sm text-brand-purple/75">
          Please sign in to publish posts, articles, or videos.
        </p>
        <Link
          href="/login"
          className="mt-6 inline-block rounded-full bg-brand-magenta px-6 py-2.5 text-sm font-semibold text-brand-white hover:bg-brand-purple"
        >
          Sign In
        </Link>
      </div>
    );
  }

  function handlePublish(e: React.FormEvent) {
    e.preventDefault();
    const record = {
      id: `upost-${Date.now()}`,
      kind,
      title,
      body,
      youtubeUrl: kind === 'VIDEO' ? youtubeUrl : undefined,
      language,
      authorName: user?.fullName ?? 'Demo User',
      createdAt: new Date().toISOString(),
    };
    try {
      const existing = JSON.parse(window.localStorage.getItem('ptm_user_posts') ?? '[]');
      window.localStorage.setItem('ptm_user_posts', JSON.stringify([record, ...existing]));
    } catch {
      // Ignore storage errors
    }
    setTitle('');
    setBody('');
    setYoutubeUrl('');
    setSavedMsg('Published locally! View it in My Content.');
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <div className="flex items-center justify-between">
        <h1 className="font-editorial text-3xl font-bold text-brand-purple">Create &amp; Publish</h1>
        <Link href="/my-content" className="text-xs font-semibold text-brand-magenta hover:underline">
          My Content →
        </Link>
      </div>

      <form onSubmit={handlePublish} className="mt-6 space-y-4 rounded-2xl bg-brand-white p-6 shadow-sm">
        <div className="grid grid-cols-2 gap-3">
          <select
            value={kind}
            onChange={(e) => setKind(e.target.value as typeof kind)}
            className="rounded-xl border border-brand-purple/20 px-3 py-2 text-sm"
          >
            <option value="POST">Community Post</option>
            <option value="ARTICLE">Editorial Article</option>
            <option value="VIDEO">YouTube Video</option>
            <option value="NEWS_TIP">News Tip</option>
          </select>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as 'en' | 'te')}
            className="rounded-xl border border-brand-purple/20 px-3 py-2 text-sm"
          >
            <option value="en">English (en)</option>
            <option value="te">తెలుగు (te)</option>
          </select>
        </div>

        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Headline / Title"
          className="w-full rounded-xl border border-brand-purple/20 px-4 py-2.5 text-sm"
        />

        {kind === 'VIDEO' && (
          <div className="space-y-3">
            <input
              type="url"
              required
              value={youtubeUrl}
              onChange={(e) => setYoutubeUrl(e.target.value)}
              placeholder="YouTube URL (youtube.com/watch?v=... or youtu.be/...)"
              className="w-full rounded-xl border border-brand-purple/20 px-4 py-2.5 text-sm"
            />
            {youtubeUrl && <YouTubePlayer url={youtubeUrl} title={title || 'Preview'} />}
          </div>
        )}

        <textarea
          required
          rows={5}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write your content..."
          className="w-full rounded-xl border border-brand-purple/20 px-4 py-2.5 text-sm"
        />

        <button
          type="submit"
          className="rounded-full bg-brand-magenta px-6 py-2.5 text-sm font-semibold text-brand-white hover:bg-brand-purple"
        >
          Publish Locally
        </button>

        {savedMsg && <p className="text-xs font-semibold text-brand-magenta">{savedMsg}</p>}
      </form>
    </div>
  );
}
