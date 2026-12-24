export const dynamic = 'force-static';

import type { MetadataRoute } from 'next';
import { buildAbsoluteUrl } from '@/lib/seo';
import { NEWS_ARTICLES, STUDIO_APPS } from '@/lib/studio-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: buildAbsoluteUrl('/'),
      lastModified: new Date('2026-12-18'),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: buildAbsoluteUrl('/privacy/'),
      lastModified: new Date('2026-12-18'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
  ];

  const appRoutes: MetadataRoute.Sitemap = STUDIO_APPS.flatMap((app) => [
    {
      url: buildAbsoluteUrl(`/apps/${app.slug}/`),
      lastModified: new Date(app.releaseDate),
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: buildAbsoluteUrl(`/apps/${app.slug}/privacy/`),
      lastModified: new Date(app.releaseDate),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
  ]);

  const newsRoutes: MetadataRoute.Sitemap = NEWS_ARTICLES.map((article) => ({
    url: buildAbsoluteUrl(`/news/${article.slug}/`),
    lastModified: new Date(article.publishedAt),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...staticRoutes, ...appRoutes, ...newsRoutes];
}
