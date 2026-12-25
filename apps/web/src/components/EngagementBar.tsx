'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Bookmark, Heart, MessageSquare, Share2 } from 'lucide-react';

export function EngagementBar({
  articleId,
  href,
  title,
  initialLikes = 24,
  initialComments = 4,
}: {
  articleId: string;
  href: string;
  title: string;
  initialLikes?: number;
  initialComments?: number;
}) {
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const likes: string[] = JSON.parse(window.localStorage.getItem('ptm_likes') ?? '[]');
      setLiked(likes.includes(articleId));
      const bookmarks: string[] = JSON.parse(window.localStorage.getItem('ptm_bookmarks') ?? '[]');
      setBookmarked(bookmarks.includes(articleId));
    } catch {
      // Ignore storage errors
    }
  }, [articleId]);

  function toggleLike(e: React.MouseEvent) {
    e.preventDefault();
    try {
      const likes: string[] = JSON.parse(window.localStorage.getItem('ptm_likes') ?? '[]');
      const next = liked ? likes.filter((id) => id !== articleId) : [...likes, articleId];
      window.localStorage.setItem('ptm_likes', JSON.stringify(next));
    } catch {
      // Ignore
    }
    setLiked(!liked);
  }

  function toggleBookmark(e: React.MouseEvent) {
    e.preventDefault();
    try {
      const saved: string[] = JSON.parse(window.localStorage.getItem('ptm_bookmarks') ?? '[]');
      const next = bookmarked ? saved.filter((id) => id !== articleId) : [...saved, articleId];
      window.localStorage.setItem('ptm_bookmarks', JSON.stringify(next));
    } catch {
      // Ignore
    }
    setBookmarked(!bookmarked);
  }

  async function handleShare(e: React.MouseEvent) {
    e.preventDefault();
    const url = `${window.location.origin}${href}`;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Ignore
    }
  }

  return (
    <div className="mt-4 flex items-center justify-between border-t border-brand-purple/10 pt-3 text-xs text-brand-purple/70">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={toggleLike}
          aria-label="Like story"
          className={`inline-flex items-center gap-1 font-semibold transition ${
            liked ? 'text-brand-magenta' : 'hover:text-brand-magenta'
          }`}
        >
          <Heart className="h-3.5 w-3.5" />
          {initialLikes + (liked ? 1 : 0)}
        </button>

        <Link href={href} className="inline-flex items-center gap-1 hover:text-brand-magenta">
          <MessageSquare className="h-3.5 w-3.5" />
          {initialComments}
        </Link>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleShare}
          aria-label="Share story"
          className="inline-flex items-center gap-1 hover:text-brand-magenta"
        >
          <Share2 className="h-3.5 w-3.5" />
          {copied ? 'Copied' : ''}
        </button>
        <button
          type="button"
          onClick={toggleBookmark}
          aria-label="Bookmark story"
          className={`transition ${bookmarked ? 'text-brand-magenta' : 'hover:text-brand-magenta'}`}
        >
          <Bookmark className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
