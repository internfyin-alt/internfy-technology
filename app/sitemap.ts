import type { MetadataRoute } from 'next';
import { services } from '@/lib/content';
import { aiProducts } from '@/lib/products';
import { featuredProjects } from '@/lib/projects';
import { siteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];

  const paths = [
    '/',
    '/contact',
    '/privacy',
    ...services.map(({ slug }) => `/services/${slug}`),
    ...aiProducts.map(({ slug }) => `/products/${slug}`),
    ...featuredProjects.map(({ slug }) => `/projects/${slug}`),
  ];
  return paths.map(path => ({ url: new URL(path, siteUrl).href }));
}
