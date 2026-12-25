'use client';

import { useState } from 'react';

export default function SubmitStoryPage() {
  const [submitterName, setSubmitterName] = useState('');
  const [submitterEmail, setSubmitterEmail] = useState('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [status, setStatus] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('Submitting...');
    const apiBase = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api/v1';
    const res = await fetch(`${apiBase}/submissions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ submitterName, submitterEmail, title, body, language: 'en' }),
    });
    const json = await res.json();
    setStatus(json.success ? 'Story submitted for editorial review!' : json.error?.message ?? 'Submission failed');
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="font-editorial text-3xl font-bold text-brand-purple">Submit Your Story</h1>
      <p className="mt-2 text-sm text-brand-purple/75">
        Share community stories, local issues, or human-interest pitches with our editorial desk.
      </p>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4 rounded-xl bg-brand-white p-6 shadow-sm">
        <input
          type="text"
          required
          value={submitterName}
          onChange={(e) => setSubmitterName(e.target.value)}
          placeholder="Your Name"
          className="w-full rounded-lg border border-brand-purple/20 px-4 py-2.5 text-sm"
        />
        <input
          type="email"
          required
          value={submitterEmail}
          onChange={(e) => setSubmitterEmail(e.target.value)}
          placeholder="Your Email"
          className="w-full rounded-lg border border-brand-purple/20 px-4 py-2.5 text-sm"
        />
        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Story Headline"
          className="w-full rounded-lg border border-brand-purple/20 px-4 py-2.5 text-sm"
        />
        <textarea
          required
          rows={6}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write your story or pitch..."
          className="w-full rounded-lg border border-brand-purple/20 px-4 py-2.5 text-sm"
        />
        <button
          type="submit"
          className="rounded-full bg-brand-magenta px-6 py-2.5 text-sm font-semibold text-brand-white hover:bg-brand-purple"
        >
          Submit Story
        </button>
        {status && <p className="text-xs text-brand-purple">{status}</p>}
      </form>
    </div>
  );
}
