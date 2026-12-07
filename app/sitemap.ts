import type { MetadataRoute } from 'next';
import { services } from '@/lib/content';
import { siteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];

  const paths = ['/', '/contact', '/privacy', ...services.map(({ slug }) => `/services/${slug}`)];
  return paths.map(path => ({ url: new URL(path, siteUrl).href }));
}
