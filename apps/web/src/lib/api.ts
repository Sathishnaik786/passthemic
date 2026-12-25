import { MOCK_ARTICLES, filterMockArticles } from '@passthemic/mock-data';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api/v1';

export interface ContentSummary {
  id: string;
  contentType: string;
  region: string;
  isBreaking: boolean;
  isFeatured: boolean;
  isSponsored: boolean;
  publishedAt: string | null;
  viewCount: number;
  slug: string;
  title: string;
  subtitle: string | null;
  summary: string | null;
  readingTimeMinutes: number;
  language: 'en' | 'te';
  featuredImage?: string;
  sourceAttribution?: string;
  likesCount?: number;
  commentsCount?: number;
}

export async function fetchContentList(params: {
  contentType?: string;
  language?: 'en' | 'te';
  q?: string;
  page?: number;
  limit?: number;
}): Promise<ContentSummary[]> {
  try {
    const url = new URL(`${API_BASE}/content`);
    if (params.contentType) url.searchParams.set('contentType', params.contentType);
    if (params.language) url.searchParams.set('language', params.language);
    if (params.q) url.searchParams.set('q', params.q);
    if (params.page) url.searchParams.set('page', String(params.page));
    if (params.limit) url.searchParams.set('limit', String(params.limit));

    const res = await fetch(url.toString(), { next: { revalidate: 60 } });
    if (!res.ok) throw new Error('API unavailable');
    const json = await res.json();
    const data = json.data ?? [];
    if (data.length > 0) return data;
  } catch {
    // Fallback to centralized mock-data layer in frontend-only prototype mode
  }

  return filterMockArticles({
    contentType: params.contentType,
    language: params.language,
    q: params.q,
    limit: params.limit,
  });
}

export async function fetchContentBySlug(slug: string) {
  try {
    const res = await fetch(`${API_BASE}/content/${encodeURIComponent(slug)}`, {
      next: { revalidate: 60 },
    });
    if (res.ok) {
      const json = await res.json();
      if (json.data) return json.data;
    }
  } catch {
    // Fallback to centralized mock-data layer
  }
  return MOCK_ARTICLES.find((a) => a.slug === slug) ?? null;
}
