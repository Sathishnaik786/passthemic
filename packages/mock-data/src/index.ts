import type { ContentBlock, EditorialStatus, Language, TranslationStatus } from '@passthemic/types';
import { CATALOG_ARTICLES } from './catalog.js';

export interface MockArticle {
  id: string;
  contentType: string;
  status: EditorialStatus;
  region: string;
  categorySlug: string;
  authorName: string;
  isBreaking: boolean;
  isFeatured: boolean;
  isSponsored: boolean;
  publishedAt: string;
  viewCount: number;
  slug: string;
  title: string;
  subtitle: string | null;
  summary: string;
  readingTimeMinutes: number;
  language: Language;
  translationStatus: TranslationStatus;
  sourceAttribution?: string;
  featuredImage?: string;
  likesCount?: number;
  commentsCount?: number;
  blocks: ContentBlock[];
}

export interface MockDemoUser {
  id: string;
  displayName: string;
  email: string;
  role: 'READER' | 'CONTRIBUTOR' | 'JOURNALIST' | 'FACT_CHECKER' | 'EDITOR_IN_CHIEF' | 'MANAGING_EDITOR' | 'SUPER_ADMIN';
}

export interface MockComment {
  id: string;
  articleId: string;
  authorName: string;
  body: string;
  createdAt: string;
}

export interface MockAd {
  id: string;
  title: string;
  advertiserName: string;
  placement: string;
  targetUrl: string;
  status: 'ACTIVE' | 'PAUSED' | 'DRAFT';
  impressions: number;
  clicks: number;
}

export interface MockSponsorship {
  id: string;
  sponsorName: string;
  campaignTitle: string;
  disclosureText: string;
  isActive: boolean;
}

export const MOCK_DEMO_USERS: MockDemoUser[] = [
  { id: 'u-reader', displayName: 'Ananya Rao', email: 'reader@passthemic.in', role: 'READER' },
  { id: 'u-contrib', displayName: 'Karthikeya Varma', email: 'contributor@passthemic.in', role: 'CONTRIBUTOR' },
  { id: 'u-journalist', displayName: 'Meghana Reddy', email: 'journalist@passthemic.in', role: 'JOURNALIST' },
  { id: 'u-fact', displayName: 'Srinivasulu K', email: 'factcheck@passthemic.in', role: 'FACT_CHECKER' },
  { id: 'u-editor', displayName: 'Lakshmi Narayana', email: 'editor@passthemic.in', role: 'EDITOR_IN_CHIEF' },
  { id: 'u-admin', displayName: 'Sathish Kumar', email: 'admin@passthemic.in', role: 'SUPER_ADMIN' },
];

export const MOCK_CATEGORIES = [
  { id: 'cat-1', slug: 'hyderabad', nameEn: 'Hyderabad', nameTe: 'హైదరాబాద్' },
  { id: 'cat-2', slug: 'telangana', nameEn: 'Telangana', nameTe: 'తెలంగాణ' },
  { id: 'cat-3', slug: 'andhra-pradesh', nameEn: 'Andhra Pradesh', nameTe: 'ఆంధ్రప్రదేశ్' },
  { id: 'cat-4', slug: 'culture', nameEn: 'Culture & People', nameTe: 'సంస్కృతి' },
];

export const MOCK_ARTICLES: MockArticle[] = [
  ...CATALOG_ARTICLES,
  {
    id: 'mock-1',
    contentType: 'NEWS',
    status: 'PUBLISHED',
    region: 'HYDERABAD',
    categorySlug: 'hyderabad',
    authorName: 'Meghana Reddy',
    isBreaking: true,
    isFeatured: true,
    isSponsored: false,
    publishedAt: '2026-12-24T09:00:00Z',
    viewCount: 1420,
    slug: 'hyderabad-emerging-civic-tech-ecosystem',
    title: "Hyderabad's Emerging Civic-Tech Ecosystem",
    subtitle: 'How local founders and urban planners are building open-data tools for Telangana.',
    summary:
      'A closer look at grassroots civic-technology teams transforming public transit and water-grid transparency across Hyderabad.',
    readingTimeMinutes: 4,
    language: 'en',
    translationStatus: 'PUBLISHED',
    blocks: [
      {
        id: 'b1',
        type: 'paragraph',
        data: {
          text: 'Across Hyderabad, a new wave of civic technologists is partnering with municipal researchers to make neighborhood-level infrastructure data accessible to everyday citizens.',
        },
      },
      {
        id: 'b2',
        type: 'quote',
        data: {
          text: 'When public data is readable in both English and Telugu, communities participate with real confidence.',
        },
      },
    ],
  },
  {
    id: 'mock-2',
    contentType: 'CONVERSATION',
    status: 'PUBLISHED',
    region: 'TELANGANA',
    categorySlug: 'telangana',
    authorName: 'Lakshmi Narayana',
    isBreaking: false,
    isFeatured: true,
    isSponsored: false,
    publishedAt: '2026-12-23T14:30:00Z',
    viewCount: 980,
    slug: 'voices-from-warangal-handloom-collectives',
    title: 'Voices from Warangal Handloom Collectives',
    subtitle: 'In conversation with third-generation weavers navigating digital marketplaces.',
    summary:
      'Artisans share how direct-to-reader storytelling and fair-trade collectives are reshaping rural livelihoods.',
    readingTimeMinutes: 6,
    language: 'en',
    translationStatus: 'APPROVED',
    blocks: [
      {
        id: 'b3',
        type: 'paragraph',
        data: {
          text: 'In Warangal, weaving cooperatives are adopting digital catalogs while preserving centuries-old natural dyeing techniques.',
        },
      },
    ],
  },
  {
    id: 'mock-3',
    contentType: 'PEOPLE_PROFILE',
    status: 'PUBLISHED',
    region: 'ANDHRA_PRADESH',
    categorySlug: 'andhra-pradesh',
    authorName: 'Karthikeya Varma',
    isBreaking: false,
    isFeatured: false,
    isSponsored: false,
    publishedAt: '2026-12-22T10:15:00Z',
    viewCount: 760,
    slug: 'visakhapatnam-coastal-conservationists',
    title: 'Guardians of the Visakhapatnam Coastline',
    subtitle: 'Meet the marine biologists and student volunteers mapping coastal biodiversity.',
    summary:
      'Community-led coastal monitoring along Andhra Pradesh is inspiring a new generation of environmental journalists.',
    readingTimeMinutes: 5,
    language: 'en',
    translationStatus: 'TRANSLATION_REVIEW',
    blocks: [
      {
        id: 'b4',
        type: 'paragraph',
        data: {
          text: 'Every weekend at dawn, volunteers along the Visakhapatnam coast document shifting shorelines and native marine habitats.',
        },
      },
    ],
  },
  {
    id: 'mock-4',
    contentType: 'PERSPECTIVE',
    status: 'PUBLISHED',
    region: 'TELANGANA',
    categorySlug: 'culture',
    authorName: 'Lakshmi Narayana',
    isBreaking: false,
    isFeatured: false,
    isSponsored: false,
    publishedAt: '2026-12-21T08:00:00Z',
    viewCount: 640,
    slug: 'why-bilingual-journalism-matters-now',
    title: 'Why Bilingual Journalism Matters Now',
    subtitle: 'Bridging English and Telugu newsrooms without losing cultural nuance.',
    summary:
      'Editorial perspective on why regional reporting deserves equal rigor and craft in both Telugu and English.',
    readingTimeMinutes: 4,
    language: 'en',
    translationStatus: 'DRAFT',
    blocks: [
      {
        id: 'b5',
        type: 'paragraph',
        data: {
          text: 'True bilingual journalism is never a mechanical translation—it is an editorial commitment to every reader.',
        },
      },
    ],
  },
  {
    id: 'mock-5',
    contentType: 'NEWS',
    status: 'PUBLISHED',
    region: 'HYDERABAD',
    categorySlug: 'hyderabad',
    authorName: 'Meghana Reddy',
    isBreaking: false,
    isFeatured: true,
    isSponsored: false,
    publishedAt: '2026-12-24T09:00:00Z',
    viewCount: 1120,
    slug: 'hyderabad-civic-tech-te',
    title: 'హైదరాబాద్‌లో విస్తరిస్తున్న సివిక్-టెక్ వేదికలు',
    subtitle: 'తెలంగాణలో ఓపెన్-డేటా సాధనాలను నిర్మిస్తున్న స్థానిక యువత.',
    summary: 'నగర మౌలిక సదుపాయాల పారదర్శకతను పెంచుతున్న హైదరాబాద్ సాంకేతిక బృందాలపై ప్రత్యేక కథనం.',
    readingTimeMinutes: 4,
    language: 'te',
    translationStatus: 'PUBLISHED',
    blocks: [
      {
        id: 'b6',
        type: 'paragraph',
        data: {
          text: 'హైదరాబాద్‌లో పౌర సమాజానికి ఉపయోగపడేలా ఓపెన్ డేటా సాధనాలను రూపొందిస్తున్న కొత్త తరం సాంకేతిక నిపుణుల సంఖ్య పెరుగుతోంది.',
        },
      },
    ],
  },
];

export const MOCK_ADS: MockAd[] = [
  {
    id: 'ad-1',
    title: 'Deccan Literary Festival 2027 — Early Bird Passes',
    advertiserName: 'Deccan Arts Foundation',
    placement: 'article_sidebar',
    targetUrl: 'https://passthemic.in',
    status: 'ACTIVE',
    impressions: 12450,
    clicks: 430,
  },
];

export const MOCK_SPONSORSHIPS: MockSponsorship[] = [
  {
    id: 'sp-1',
    sponsorName: 'Telangana Handloom Co-op',
    campaignTitle: 'Artisans of the Deccan Series',
    disclosureText: 'Supported by Telangana Handloom Co-op. Editorial independence maintained.',
    isActive: true,
  },
];

export interface MockSubmission {
  id: string;
  submitterName: string;
  submitterEmail: string;
  title: string;
  body: string;
  language: Language;
  region: string;
  status: 'PENDING' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED';
  createdAt: string;
}

export const MOCK_SUBMISSIONS: MockSubmission[] = [
  {
    id: 'sub-1',
    submitterName: 'Ramesh Goud',
    submitterEmail: 'ramesh@example.com',
    title: 'Solar Microgrids Transforming Nalgonda Villages',
    body: 'Local farmer cooperatives have installed community solar microgrids powering irrigation pumps.',
    language: 'en',
    region: 'TELANGANA',
    status: 'PENDING',
    createdAt: '2026-12-23T11:00:00Z',
  },
];

export const MOCK_COMMENTS: MockComment[] = [
  {
    id: 'cmt-1',
    articleId: 'mock-1',
    authorName: 'Ananya Rao',
    body: 'Great reporting on open civic data in Hyderabad!',
    createdAt: '2026-12-24T10:15:00Z',
  },
];

export function filterMockArticles(params: {
  contentType?: string;
  language?: Language;
  q?: string;
  limit?: number;
}): MockArticle[] {
  return MOCK_ARTICLES.filter((item) => {
    if (params.contentType && item.contentType !== params.contentType) return false;
    if (params.language && item.language !== params.language) return false;
    if (params.q && !item.title.toLowerCase().includes(params.q.toLowerCase())) return false;
    return true;
  }).slice(0, params.limit ?? 20);
}

export function getArticleById(articles: MockArticle[], id: string): MockArticle | undefined {
  return articles.find((a) => a.id === id);
}

export function createArticleRecord(
  articles: MockArticle[],
  input: Pick<MockArticle, 'title' | 'summary' | 'contentType' | 'language' | 'region' | 'authorName'>,
): MockArticle[] {
  const newArticle: MockArticle = {
    id: `mock-${Date.now()}`,
    status: 'DRAFT',
    categorySlug: input.region.toLowerCase().replace('_', '-'),
    isBreaking: false,
    isFeatured: false,
    isSponsored: false,
    publishedAt: new Date().toISOString(),
    viewCount: 0,
    slug: `${input.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString(36)}`,
    subtitle: null,
    readingTimeMinutes: 3,
    translationStatus: 'DRAFT',
    blocks: [{ id: 'b-1', type: 'paragraph', data: { text: input.summary } }],
    ...input,
  };
  return [newArticle, ...articles];
}

export function updateArticleStatusRecord(
  articles: MockArticle[],
  id: string,
  status: EditorialStatus,
): MockArticle[] {
  return articles.map((a) => (a.id === id ? { ...a, status } : a));
}

export function deleteArticleRecord(articles: MockArticle[], id: string): MockArticle[] {
  return articles.filter((a) => a.id !== id);
}

export function getAnalyticsSummary(articles: MockArticle[]) {
  const totalViews = articles.reduce((sum, a) => sum + a.viewCount, 0);
  const enCount = articles.filter((a) => a.language === 'en').length;
  const teCount = articles.filter((a) => a.language === 'te').length;
  return {
    totalArticles: articles.length,
    publishedArticles: articles.filter((a) => a.status === 'PUBLISHED').length,
    draftArticles: articles.filter((a) => a.status === 'DRAFT').length,
    totalViews,
    enCount,
    teCount,
  };
}
