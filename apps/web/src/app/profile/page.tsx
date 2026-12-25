'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Bookmark, Edit3, FileText, MapPin, MessageSquare, Settings, Trash2 } from 'lucide-react';
import { MOCK_ARTICLES, type MockArticle } from '@passthemic/mock-data';
import { useDemoAuth } from '@/providers/demo-auth-provider';
import { MobileProfileView } from '@/components/MobileProfileView';

interface UserPost {
  id: string;
  kind: string;
  title: string;
  body: string;
  language: string;
  createdAt: string;
}

type TabKey = 'overview' | 'posts' | 'bookmarks' | 'submissions' | 'comments' | 'activity';

export default function ProfilePage() {
  const { user, isAuthenticated, logout } = useDemoAuth();
  const [tab, setTab] = useState<TabKey>('overview');
  const [posts, setPosts] = useState<UserPost[]>([]);
  const [bookmarks, setBookmarks] = useState<MockArticle[]>([]);

  useEffect(() => {
    try {
      setPosts(JSON.parse(window.localStorage.getItem('ptm_user_posts') ?? '[]'));
      const bmIds: string[] = JSON.parse(window.localStorage.getItem('ptm_bookmarks') ?? '[]');
      setBookmarks(MOCK_ARTICLES.filter((a) => bmIds.includes(a.id)));
    } catch {
      // Ignore storage errors
    }
  }, []);

  if (!isAuthenticated || !user) {
    return (
      <>
        <MobileProfileView />
        <div className="mx-auto hidden max-w-md px-4 py-16 text-center md:block">
          <h1 className="font-editorial text-2xl font-bold text-brand-purple">Reader Profile</h1>
          <p className="mt-2 text-sm text-brand-purple/75">Sign in to view your profile.</p>
          <Link
            href="/login"
            className="mt-6 inline-block rounded-full bg-brand-magenta px-6 py-2.5 text-sm font-semibold text-brand-white"
          >
            Sign In
          </Link>
        </div>
      </>
    );
  }

  const initials = user.fullName
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  function removeBookmark(id: string) {
    const next = bookmarks.filter((b) => b.id !== id);
    setBookmarks(next);
    try {
      window.localStorage.setItem('ptm_bookmarks', JSON.stringify(next.map((b) => b.id)));
    } catch {
      // Ignore
    }
  }

  function deletePost(id: string) {
    const next = posts.filter((p) => p.id !== id);
    setPosts(next);
    try {
      window.localStorage.setItem('ptm_user_posts', JSON.stringify(next));
    } catch {
      // Ignore
    }
  }

  const tabs: Array<{ key: TabKey; label: string }> = [
    { key: 'overview', label: 'Overview' },
    { key: 'posts', label: `My Posts (${posts.length})` },
    { key: 'bookmarks', label: `Bookmarks (${bookmarks.length})` },
    { key: 'submissions', label: 'Submissions (0)' },
    { key: 'comments', label: 'Comments' },
    { key: 'activity', label: 'Activity' },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      {/* Cover & Header */}
      <div className="overflow-hidden rounded-2xl border border-brand-purple/10 bg-brand-white shadow-sm">
        <div className="h-32 bg-brand-purple sm:h-40" />
        <div className="px-6 pb-6">
          <div className="-mt-12 flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-end gap-4">
              {user.avatarDataUrl ? (
                <img
                  src={user.avatarDataUrl}
                  alt={user.fullName}
                  className="h-24 w-24 rounded-2xl border-4 border-brand-white object-cover shadow"
                />
              ) : (
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-brand-white bg-brand-magenta font-editorial text-2xl font-bold text-brand-white shadow">
                  {initials}
                </div>
              )}
              <div className="pb-1">
                <div className="flex items-center gap-2">
                  <h1 className="font-editorial text-2xl font-bold text-brand-purple">{user.fullName}</h1>
                  <span className="rounded-full bg-brand-magenta/10 px-2.5 py-0.5 text-[10px] font-bold uppercase text-brand-magenta">
                    {user.role}
                  </span>
                </div>
                <p className="text-xs text-brand-purple/70">@{user.username}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Link
                href="/profile/edit"
                className="inline-flex items-center gap-1.5 rounded-full bg-brand-purple px-4 py-2 text-xs font-semibold text-brand-white hover:bg-brand-magenta"
              >
                <Edit3 className="h-3.5 w-3.5" /> Edit Profile
              </Link>
              <Link
                href="/settings"
                className="inline-flex items-center gap-1.5 rounded-full border border-brand-purple/20 px-4 py-2 text-xs font-semibold text-brand-purple hover:border-brand-magenta"
              >
                <Settings className="h-3.5 w-3.5" /> Settings
              </Link>
              <button
                type="button"
                onClick={logout}
                className="rounded-full border border-brand-magenta/40 px-4 py-2 text-xs font-semibold text-brand-magenta hover:bg-brand-magenta hover:text-brand-white"
              >
                Sign Out
              </button>
            </div>
          </div>

          {user.bio && <p className="mt-4 text-sm text-brand-purple/85">{user.bio}</p>}
          {user.location && (
            <p className="mt-2 inline-flex items-center gap-1 text-xs text-brand-purple/60">
              <MapPin className="h-3.5 w-3.5" /> {user.location}
            </p>
          )}

          {/* Stats */}
          <div className="mt-6 grid grid-cols-2 gap-3 border-t border-brand-purple/10 pt-5 sm:grid-cols-4">
            <div className="rounded-xl bg-brand-ivory p-3">
              <div className="text-xs text-brand-purple/60">Posts</div>
              <div className="mt-0.5 font-editorial text-xl font-bold text-brand-purple">{posts.length}</div>
            </div>
            <div className="rounded-xl bg-brand-ivory p-3">
              <div className="text-xs text-brand-purple/60">Bookmarks</div>
              <div className="mt-0.5 font-editorial text-xl font-bold text-brand-magenta">{bookmarks.length}</div>
            </div>
            <div className="rounded-xl bg-brand-ivory p-3">
              <div className="text-xs text-brand-purple/60">Submissions</div>
              <div className="mt-0.5 font-editorial text-xl font-bold text-brand-purple">0</div>
            </div>
            <div className="rounded-xl bg-brand-ivory p-3">
              <div className="text-xs text-brand-purple/60">Language</div>
              <div className="mt-0.5 font-editorial text-xl font-bold text-brand-purple">
                {user.preferredLanguage === 'te' ? 'తెలుగు' : 'EN'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex gap-2 overflow-x-auto border-b border-brand-purple/10 pb-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              tab === t.key
                ? 'bg-brand-purple text-brand-white'
                : 'text-brand-purple/75 hover:bg-brand-white hover:text-brand-magenta'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {tab === 'overview' && (
          <div className="rounded-2xl border border-brand-purple/10 bg-brand-white p-6 text-sm text-brand-purple/80">
            <h2 className="font-editorial text-lg font-bold text-brand-purple">Account Details</h2>
            <dl className="mt-4 grid gap-3 sm:grid-cols-2">
              <div>
                <dt className="text-xs text-brand-purple/60">Full Name</dt>
                <dd className="font-semibold text-brand-purple">{user.fullName}</dd>
              </div>
              <div>
                <dt className="text-xs text-brand-purple/60">Username</dt>
                <dd className="font-semibold text-brand-purple">@{user.username}</dd>
              </div>
              {user.phone && (
                <div>
                  <dt className="text-xs text-brand-purple/60">Phone</dt>
                  <dd className="font-semibold text-brand-purple">{user.phone}</dd>
                </div>
              )}
              {user.email && (
                <div>
                  <dt className="text-xs text-brand-purple/60">Email</dt>
                  <dd className="font-semibold text-brand-purple">{user.email}</dd>
                </div>
              )}
            </dl>
          </div>
        )}

        {tab === 'posts' && (
          <div className="space-y-3">
            {posts.length === 0 ? (
              <div className="rounded-2xl bg-brand-white p-8 text-center text-sm text-brand-purple/70">
                <FileText className="mx-auto h-8 w-8 text-brand-purple/30" />
                <p className="mt-2">No posts published yet.</p>
                <Link href="/create" className="mt-3 inline-block text-xs font-semibold text-brand-magenta underline">
                  Create your first post
                </Link>
              </div>
            ) : (
              posts.map((p) => (
                <div key={p.id} className="flex items-start justify-between rounded-xl bg-brand-white p-5 shadow-sm">
                  <div>
                    <span className="text-[10px] font-bold uppercase text-brand-magenta">{p.kind}</span>
                    <h3 className="mt-1 font-editorial text-base font-bold text-brand-purple">{p.title}</h3>
                    <p className="mt-1 text-xs text-brand-purple/75">{p.body}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deletePost(p.id)}
                    aria-label={`Delete ${p.title}`}
                    className="p-2 text-brand-purple/50 hover:text-brand-magenta"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {tab === 'bookmarks' && (
          <div className="space-y-3">
            {bookmarks.length === 0 ? (
              <div className="rounded-2xl bg-brand-white p-8 text-center text-sm text-brand-purple/70">
                <Bookmark className="mx-auto h-8 w-8 text-brand-purple/30" />
                <p className="mt-2">No bookmarked stories yet.</p>
              </div>
            ) : (
              bookmarks.map((b) => (
                <div key={b.id} className="flex items-center justify-between rounded-xl bg-brand-white p-5 shadow-sm">
                  <Link href={`/news/${b.slug}`} className="font-editorial text-base font-bold text-brand-purple hover:text-brand-magenta">
                    {b.title}
                  </Link>
                  <button
                    type="button"
                    onClick={() => removeBookmark(b.id)}
                    aria-label={`Remove ${b.title}`}
                    className="p-2 text-brand-purple/50 hover:text-brand-magenta"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {(tab === 'submissions' || tab === 'comments' || tab === 'activity') && (
          <div className="rounded-2xl bg-brand-white p-8 text-center text-sm text-brand-purple/70">
            <MessageSquare className="mx-auto h-8 w-8 text-brand-purple/30" />
            <p className="mt-2">No {tab} recorded yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
