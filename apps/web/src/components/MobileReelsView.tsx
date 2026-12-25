'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Bookmark, Heart, MessageCircle, Share2, X } from 'lucide-react';
import { MOCK_ARTICLES } from '@passthemic/mock-data';
import { useI18n } from '@/providers/i18n-provider';

function extractYouTubeId(url?: string | null): string | null {
  if (!url) return null;
  const patterns = [
    /(?:youtube\.com\/watch\?(?:.*&)?v=)([a-zA-Z0-9_-]{11})/,
    /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
  ];
  for (const p of patterns) {
    const m = url.match(p);
    if (m?.[1]) return m[1];
  }
  return null;
}

export function MobileReelsView() {
  const router = useRouter();
  const { dict, dir } = useI18n();
  const [activeIndex, setActiveIndex] = useState(0);
  const [feedMode, setFeedMode] = useState<'for_you' | 'following'>('for_you');
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const [followedCreators, setFollowedCreators] = useState<Record<string, boolean>>({});
  const [commentsReelId, setCommentsReelId] = useState<string | null>(null);
  const [detailsReelId, setDetailsReelId] = useState<string | null>(null);

  const reels = useMemo(
    () =>
      MOCK_ARTICLES.filter(
        (a) => a.contentType === 'VIDEO' && extractYouTubeId(a.sourceAttribution) !== null
      ),
    []
  );

  const activeDetailsReel = reels.find((r) => r.id === detailsReelId) ?? null;

  return (
    <div dir={dir} className="fixed inset-0 z-50 bg-black md:hidden">
      {/* Top Overlay */}
      <div className="pointer-events-none fixed inset-x-0 top-3 z-20 flex items-center justify-between px-4">
        <button
          type="button"
          onClick={() => router.back()}
          aria-label={dict.common.back}
          className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="pointer-events-auto flex items-center gap-3 rounded-full bg-black/50 px-4 py-1.5 text-sm font-semibold">
          <button
            type="button"
            onClick={() => setFeedMode('for_you')}
            className={feedMode === 'for_you' ? 'text-white' : 'text-white/60'}
          >
            For You
          </button>
          <span className="text-white/35">|</span>
          <button
            type="button"
            onClick={() => setFeedMode('following')}
            className={feedMode === 'following' ? 'text-white' : 'text-white/60'}
          >
            {dict.common.following}
          </button>
        </div>
        <div className="w-9" />
      </div>

      {/* Vertical Snap Feed */}
      <div
        className="h-[100dvh] w-full snap-y snap-mandatory overflow-y-scroll"
        onScroll={(e) => {
          const el = e.currentTarget;
          const idx = Math.round(el.scrollTop / el.clientHeight);
          if (idx !== activeIndex && idx >= 0 && idx < reels.length) {
            setActiveIndex(idx);
          }
        }}
      >
        {reels.map((item, idx) => {
          const videoId = extractYouTubeId(item.sourceAttribution);
          const isActive = idx === activeIndex;
          const isLiked = !!likedIds[item.id];
          const isSaved = !!savedIds[item.id];
          const creator = item.authorName ?? 'PASS THE MIC';
          const isFollowing = !!followedCreators[creator];

          return (
            <section
              key={item.id}
              className="relative flex h-[100dvh] w-full snap-start items-center justify-center bg-black"
            >
              {isActive && videoId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&playsinline=1&rel=0`}
                  title={item.title}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  className="aspect-[9/16] max-h-[82dvh] w-full max-w-[420px] rounded-xl border-0"
                />
              ) : (
                <div className="aspect-[9/16] max-h-[82dvh] w-full max-w-[420px] rounded-xl bg-[#12081B]" />
              )}

              {/* Right Social Action Rail */}
              <div className="absolute bottom-24 right-3 z-20 flex flex-col items-center gap-5 text-white">
                <button
                  type="button"
                  onClick={() => setLikedIds((p) => ({ ...p, [item.id]: !p[item.id] }))}
                  className="flex flex-col items-center gap-1"
                >
                  <Heart
                    className="h-7 w-7"
                    fill={isLiked ? '#F00F68' : 'none'}
                    color={isLiked ? '#F00F68' : '#FFFFFF'}
                  />
                  <span className="text-[11px] font-semibold">{dict.common.like}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCommentsReelId(item.id)}
                  className="flex flex-col items-center gap-1"
                >
                  <MessageCircle className="h-7 w-7" />
                  <span className="text-[11px] font-semibold">{dict.common.comments}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({ title: item.title, url: window.location.href }).catch(() => {});
                    }
                  }}
                  className="flex flex-col items-center gap-1"
                >
                  <Share2 className="h-7 w-7" />
                  <span className="text-[11px] font-semibold">{dict.common.share}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSavedIds((p) => ({ ...p, [item.id]: !p[item.id] }))}
                  className="flex flex-col items-center gap-1"
                >
                  <Bookmark
                    className="h-7 w-7"
                    fill={isSaved ? '#F00F68' : 'none'}
                    color={isSaved ? '#F00F68' : '#FFFFFF'}
                  />
                  <span className="text-[11px] font-semibold">{dict.common.save}</span>
                </button>
              </div>

              {/* Bottom-Left Creator & Description */}
              <div className="absolute bottom-6 left-3 right-16 z-20 space-y-2 text-white">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F00F68] text-xs font-bold">
                    {creator[0]?.toUpperCase()}
                  </span>
                  <span className="text-sm font-bold">{creator}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setFollowedCreators((p) => ({ ...p, [creator]: !p[creator] }))
                    }
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                      isFollowing ? 'border-[#F00F68] bg-[#F00F68]' : 'border-white'
                    }`}
                  >
                    {isFollowing ? dict.common.following : dict.common.follow}
                  </button>
                </div>
                <p className="line-clamp-2 text-xs leading-relaxed text-white/95">{item.title}</p>
                <button
                  type="button"
                  onClick={() => setDetailsReelId(item.id)}
                  className="text-xs font-semibold text-white/80 underline"
                >
                  {dict.common.more}
                </button>
              </div>
            </section>
          );
        })}
      </div>

      {/* Comments Bottom Sheet */}
      {commentsReelId && (
        <div className="fixed inset-0 z-50 flex items-end bg-black/60">
          <div className="w-full rounded-t-2xl bg-white p-4 text-[#281039]">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-bold">{dict.common.comments}</h3>
              <button type="button" onClick={() => setCommentsReelId(null)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="py-6 text-center text-xs text-gray-500">
              No comments yet. Be the first to comment!
            </p>
          </div>
        </div>
      )}

      {/* Post Details Bottom Sheet */}
      {activeDetailsReel && (
        <div className="fixed inset-0 z-50 flex items-end bg-black/60">
          <div className="max-h-[80dvh] w-full overflow-y-auto rounded-t-2xl bg-white p-5 text-[#281039]">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-bold">Post Details</h3>
              <button type="button" onClick={() => setDetailsReelId(null)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <h4 className="text-base font-bold">{activeDetailsReel.title}</h4>
            {activeDetailsReel.subtitle && (
              <p className="mt-2 text-sm text-gray-700">{activeDetailsReel.subtitle}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
