import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.APP_URL ?? 'https://passthemic.in';
  const routes = [
    '',
    '/news',
    '/conversations',
    '/people',
    '/perspectives',
    '/unfiltered',
    '/videos',
    '/podcasts',
    '/about',
    '/editorial-policy',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily',
    priority: route === '' ? 1 : 0.8,
  }));
}
