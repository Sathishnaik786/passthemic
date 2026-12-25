'use client';

import { useState } from 'react';
import { Play, X } from 'lucide-react';
import { extractYouTubeId } from './YouTubePlayer';

export function InlineVideoPlayer({
  youtubeUrl,
  title,
  thumbnailUrl,
  isVertical = false,
  isPlaying,
  onPlay,
  onClose,
}: {
  youtubeUrl: string;
  title: string;
  thumbnailUrl?: string;
  isVertical?: boolean;
  isPlaying: boolean;
  onPlay: () => void;
  onClose: () => void;
}) {
  const [imgError, setImgError] = useState(false);
  const videoId = extractYouTubeId(youtubeUrl);
  const aspectClass = isVertical ? 'aspect-[9/16]' : 'aspect-video';

  if (!videoId) {
    return (
      <div className={`flex ${aspectClass} w-full items-center justify-center bg-brand-purple/10 text-xs text-brand-purple/70`}>
        Video unavailable
      </div>
    );
  }

  if (isPlaying) {
    return (
      <div className="w-full bg-black">
        <div className="flex justify-end bg-brand-purple px-2 py-1">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onClose();
            }}
            aria-label="Close video player"
            className="inline-flex items-center gap-1 rounded bg-brand-magenta px-2 py-0.5 text-[11px] font-semibold text-white hover:bg-white hover:text-brand-purple"
          >
            <X className="h-3.5 w-3.5" /> Close
          </button>
        </div>
        <div className={`${aspectClass} w-full`}>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
          />
        </div>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onPlay();
      }}
      aria-label={`Play ${title}`}
      className={`group/play relative block ${aspectClass} w-full overflow-hidden bg-brand-purple/10 text-left`}
    >
      {!imgError && thumbnailUrl ? (
        <img
          src={thumbnailUrl}
          alt={title}
          loading="lazy"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition duration-300 group-hover/play:scale-105"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-brand-purple text-xs font-bold uppercase tracking-widest text-brand-white/70">
          PASS THE MIC
        </div>
      )}
      <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition group-hover/play:bg-black/40">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-magenta text-brand-white shadow-lg transition group-hover/play:scale-110">
          <Play className="h-5 w-5 fill-current" />
        </span>
      </span>
    </button>
  );
}
