'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { ContentSummary } from '@/lib/api';
import { EngagementBar } from './EngagementBar';
import { InlineVideoPlayer } from './InlineVideoPlayer';
import { extractYouTubeId } from './YouTubePlayer';

export function ContentCard({
  item,
  basePath,
  isPlaying = false,
  onPlay,
  onClose,
}: {
  item: ContentSummary;
  basePath: string;
  isPlaying?: boolean;
  onPlay?: () => void;
  onClose?: () => void;
}) {
  const [imgError, setImgError] = useState(false);
  const href = `${basePath}/${item.slug}`;
  const hasPlayableVideo = Boolean(item.sourceAttribution && extractYouTubeId(item.sourceAttribution));
  const isShort = Boolean(item.sourceAttribution?.includes('/shorts/'));

  return (
    <div className="group flex flex-col justify-between overflow-hidden rounded-xl border border-brand-purple/10 bg-brand-white transition hover:border-brand-magenta">
      <div>
        {hasPlayableVideo && onPlay && onClose ? (
          <InlineVideoPlayer
            youtubeUrl={item.sourceAttribution!}
            title={item.title}
            thumbnailUrl={item.featuredImage}
            isVertical={isShort}
            isPlaying={isPlaying}
            onPlay={onPlay}
            onClose={onClose}
          />
        ) : (
          <Link href={href} className="relative block aspect-video w-full overflow-hidden bg-brand-purple/10">
            {!imgError && item.featuredImage ? (
              <img
                src={item.featuredImage}
                alt={item.title}
                loading="lazy"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-brand-purple px-4 text-center">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-white/80">
                  PASS THE MIC
                </span>
                {item.contentType === 'PODCAST' && (
                  <span className="mt-1 rounded-full bg-brand-magenta/20 px-2.5 py-0.5 text-[10px] font-semibold text-brand-magenta">
                    Video coming soon
                  </span>
                )}
              </div>
            )}
          </Link>
        )}

        {!isPlaying && (
          <div className="p-5 pb-0">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-magenta">
              {item.region.replace('_', ' ')} · {item.readingTimeMinutes} min
            </span>
            <Link href={href}>
              <h2 className="mt-1.5 font-editorial text-lg font-bold leading-snug text-brand-purple group-hover:text-brand-magenta">
                {item.title}
              </h2>
            </Link>
            {item.summary && (
              <p className="mt-2 line-clamp-2 text-sm text-brand-purple/75">{item.summary}</p>
            )}
          </div>
        )}
      </div>

      {!isPlaying && (
        <div className="px-5 pb-4">
          <EngagementBar
            articleId={item.id}
            href={href}
            title={item.title}
            initialLikes={item.likesCount}
            initialComments={item.commentsCount}
          />
        </div>
      )}
    </div>
  );
}
