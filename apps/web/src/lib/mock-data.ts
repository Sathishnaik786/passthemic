import type { ContentBlock } from '@passthemic/types';

export interface MockArticle {
  id: string;
  contentType: string;
  region: string;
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
  language: 'en' | 'te';
  sourceAttribution?: string;
  blocks: ContentBlock[];
}

export const MOCK_ARTICLES: MockArticle[] = [
  {
    id: 'mock-1',
    contentType: 'NEWS',
    region: 'HYDERABAD',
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
    region: 'TELANGANA',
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
    region: 'ANDHRA_PRADESH',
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
    region: 'TELANGANA',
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
    region: 'HYDERABAD',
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
