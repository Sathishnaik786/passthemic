import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.APP_URL ?? 'https://passthemic.in';
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/', '/login', '/register', '/bookmarks'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
