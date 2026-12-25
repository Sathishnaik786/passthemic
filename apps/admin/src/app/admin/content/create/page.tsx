'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useDemoAdmin } from '@/lib/demo-store';

export default function AdminCreateContentPage() {
  const router = useRouter();
  const { createArticle, currentUser } = useDemoAdmin();
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [contentType, setContentType] = useState('NEWS');
  const [language, setLanguage] = useState<'en' | 'te'>('en');
  const [region, setRegion] = useState('HYDERABAD');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    createArticle({
      title,
      summary,
      contentType,
      language,
      region,
      authorName: currentUser.displayName,
    });
    router.push('/admin/content');
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <Link href="/admin/content" className="text-xs font-semibold text-brand-magenta hover:underline">
        ← Back to Content Library
      </Link>
      <h1 className="mt-2 text-3xl font-bold text-brand-purple">Create New Article</h1>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4 rounded-xl bg-brand-white p-6 shadow-sm">
        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Article Headline"
          className="w-full rounded-lg border border-brand-purple/20 px-4 py-2.5 text-sm"
        />
        <textarea
          required
          rows={4}
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder="Summary / Lead paragraph"
          className="w-full rounded-lg border border-brand-purple/20 px-4 py-2.5 text-sm"
        />
        <div className="grid grid-cols-3 gap-3">
          <select
            value={contentType}
            onChange={(e) => setContentType(e.target.value)}
            className="rounded-lg border border-brand-purple/20 px-3 py-2 text-sm"
          >
            <option value="NEWS">NEWS</option>
            <option value="CONVERSATION">CONVERSATION</option>
            <option value="PEOPLE_PROFILE">PEOPLE_PROFILE</option>
            <option value="PERSPECTIVE">PERSPECTIVE</option>
          </select>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as 'en' | 'te')}
            className="rounded-lg border border-brand-purple/20 px-3 py-2 text-sm"
          >
            <option value="en">English (en)</option>
            <option value="te">Telugu (te)</option>
          </select>
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="rounded-lg border border-brand-purple/20 px-3 py-2 text-sm"
          >
            <option value="HYDERABAD">HYDERABAD</option>
            <option value="TELANGANA">TELANGANA</option>
            <option value="ANDHRA_PRADESH">ANDHRA_PRADESH</option>
          </select>
        </div>
        <button
          type="submit"
          className="rounded-full bg-brand-magenta px-6 py-2.5 text-sm font-semibold text-brand-white hover:bg-brand-purple"
        >
          Save as Draft
        </button>
      </form>
    </div>
  );
}
