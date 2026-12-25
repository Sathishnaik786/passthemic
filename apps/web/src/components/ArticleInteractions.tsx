'use client';

import { useEffect, useState } from 'react';
import { Bookmark, Heart, MessageSquare } from 'lucide-react';

interface LocalComment {
  id: string;
  author: string;
  body: string;
  createdAt: string;
}

export function ArticleInteractions({ articleId }: { articleId: string }) {
  const [bookmarked, setBookmarked] = useState(false);
  const [likes, setLikes] = useState(12);
  const [liked, setLiked] = useState(false);
  const [comments, setComments] = useState<LocalComment[]>([]);
  const [commentText, setCommentText] = useState('');

  useEffect(() => {
    try {
      const savedBookmarks: string[] = JSON.parse(window.localStorage.getItem('ptm_bookmarks') ?? '[]');
      setBookmarked(savedBookmarks.includes(articleId));
      const savedComments: LocalComment[] = JSON.parse(
        window.localStorage.getItem(`ptm_comments_${articleId}`) ?? '[]',
      );
      setComments(savedComments);
    } catch {
      // Ignore storage errors
    }
  }, [articleId]);

  function toggleBookmark() {
    try {
      const saved: string[] = JSON.parse(window.localStorage.getItem('ptm_bookmarks') ?? '[]');
      const next = bookmarked ? saved.filter((id) => id !== articleId) : [...saved, articleId];
      window.localStorage.setItem('ptm_bookmarks', JSON.stringify(next));
      setBookmarked(!bookmarked);
    } catch {
      setBookmarked(!bookmarked);
    }
  }

  function toggleLike() {
    setLikes((prev) => (liked ? prev - 1 : prev + 1));
    setLiked(!liked);
  }

  function handleAddComment(e: React.FormEvent) {
    e.preventDefault();
    if (!commentText.trim()) return;
    const next: LocalComment[] = [
      {
        id: `c-${Date.now()}`,
        author: 'Demo Reader',
        body: commentText.trim(),
        createdAt: new Date().toLocaleDateString(),
      },
      ...comments,
    ];
    setComments(next);
    setCommentText('');
    try {
      window.localStorage.setItem(`ptm_comments_${articleId}`, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  }

  return (
    <div className="mt-10 border-t border-brand-purple/10 pt-6">
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={toggleBookmark}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition ${
            bookmarked
              ? 'border-brand-magenta bg-brand-magenta text-brand-white'
              : 'border-brand-purple/20 text-brand-purple hover:border-brand-magenta'
          }`}
        >
          <Bookmark className="h-4 w-4" />
          {bookmarked ? 'Bookmarked' : 'Bookmark'}
        </button>

        <button
          type="button"
          onClick={toggleLike}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition ${
            liked
              ? 'border-brand-magenta bg-brand-magenta/10 text-brand-magenta'
              : 'border-brand-purple/20 text-brand-purple hover:border-brand-magenta'
          }`}
        >
          <Heart className="h-4 w-4" />
          {likes}
        </button>

        <span className="inline-flex items-center gap-1.5 text-xs text-brand-purple/70">
          <MessageSquare className="h-4 w-4" />
          {comments.length} Comments
        </span>
      </div>

      <form onSubmit={handleAddComment} className="mt-6 flex gap-3">
        <input
          type="text"
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          placeholder="Add a comment..."
          className="w-full rounded-xl border border-brand-purple/20 bg-brand-white px-4 py-2.5 text-sm"
        />
        <button
          type="submit"
          className="rounded-xl bg-brand-purple px-5 py-2.5 text-sm font-semibold text-brand-white hover:bg-brand-magenta"
        >
          Post
        </button>
      </form>

      {comments.length > 0 && (
        <div className="mt-6 space-y-3">
          {comments.map((c) => (
            <div key={c.id} className="rounded-xl bg-brand-white p-4 text-sm">
              <div className="flex justify-between text-xs text-brand-purple/60">
                <strong className="text-brand-purple">{c.author}</strong>
                <span>{c.createdAt}</span>
              </div>
              <p className="mt-1 text-brand-purple/90">{c.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
