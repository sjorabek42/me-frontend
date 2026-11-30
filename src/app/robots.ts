import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  const host = (() => {
    try {
      return new URL(SITE_URL).host;
    } catch {
      return 'https://sjorabek42.uz';
    }
  })();

  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/blog', '/projects', '/resume', '/contact'],
        disallow: ['/author', '/author/', '/api/']
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: ['/author', '/author/']
      },
      {
        userAgent: 'Yandex',
        allow: '/',
        disallow: ['/author', '/author/']
      }
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host
  };
}
