import type { Metadata } from 'next';
import { siteLogo, siteName } from './content';

function getSiteUrl() {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!configuredUrl) return undefined;

  try {
    const url = new URL(configuredUrl);
    const isHttp = url.protocol === 'https:' || url.protocol === 'http:';
    const isLocal = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
    if (isHttp && !isLocal && !url.username && !url.password && url.href === url.origin + '/') {
      return url;
    }
  } catch {
    // Leave canonical URLs and sitemap entries unset until a valid origin is configured.
  }
}

export const siteUrl = getSiteUrl();

export function publicPageMetadata({
  path,
  title,
  description,
  image = siteLogo,
}: {
  path: string;
  title: string;
  description: string;
  image?: string;
}): Metadata {
  const canonical = siteUrl && new URL(path, siteUrl);
  const socialImage = siteUrl && new URL(image, siteUrl);
  const fullTitle = `${title} | ${siteName}`;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      type: 'website',
      siteName,
      title: fullTitle,
      description,
      url: canonical,
      images: socialImage ? [{ url: socialImage, alt: image === siteLogo ? siteName : title }] : undefined,
    },
    twitter: {
      card: image === siteLogo || !socialImage ? 'summary' : 'summary_large_image',
      title: fullTitle,
      description,
      images: socialImage ? [socialImage] : undefined,
    },
  };
}
