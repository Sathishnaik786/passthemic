export type YouTubeFormat = 'short' | 'standard';

export interface ParsedYouTubeUrl {
  valid: boolean;
  videoId: string | null;
  originalUrl: string | null;
  embedUrl: string | null;
  format: YouTubeFormat;
}

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

/**
 * Parses a YouTube URL (watch?v=, youtu.be/, shorts/, embed/, youtube-nocookie.com/embed/)
 * and returns the extracted 11-character video ID, format, and embed URL.
 */
export function parseYouTubeUrl(url?: string | null): ParsedYouTubeUrl {
  if (!url || typeof url !== 'string') {
    return {
      valid: false,
      videoId: null,
      originalUrl: url ?? null,
      embedUrl: null,
      format: 'standard',
    };
  }

  const trimmed = url.trim();
  const isShort = /youtube\.com\/shorts\//i.test(trimmed);
  const format: YouTubeFormat = isShort ? 'short' : 'standard';

  const patterns = [
    /(?:youtube\.com\/watch\?(?:.*&)?v=)([a-zA-Z0-9_-]{11})/,
    /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube-nocookie\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
  ];

  for (const pattern of patterns) {
    const match = trimmed.match(pattern);
    if (match && match[1] && YOUTUBE_ID_REGEX.test(match[1])) {
      const videoId = match[1];
      return {
        valid: true,
        videoId,
        originalUrl: trimmed,
        embedUrl: `https://www.youtube.com/embed/${videoId}?enablejsapi=1&playsinline=1&rel=0`,
        format,
      };
    }
  }

  return {
    valid: false,
    videoId: null,
    originalUrl: trimmed,
    embedUrl: null,
    format,
  };
}
