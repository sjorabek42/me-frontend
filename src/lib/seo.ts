import type { BlogPost, SiteProfile } from './types';
import {
  LOCALE_META,
  SUPPORTED_LOCALES,
  detectTextLanguage
} from './i18n/types';

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://sjorabek42.uz';

export const API_PUBLIC_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') || 'https://api.sjorabek42.uz';

export function resolveMediaUrl(url?: string): string {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  if (url.startsWith('/uploads/')) return `${API_PUBLIC_URL}${url}`;
  if (url.startsWith('/')) return `${SITE_URL}${url}`;
  return url;
}

export function absolutePageUrl(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${clean}`;
}

export function buildSitemapLanguages(path: string): Record<string, string> {
  const baseUrl = absolutePageUrl(path);
  const langs: Record<string, string> = {
    'x-default': baseUrl
  };
  for (const code of SUPPORTED_LOCALES) {
    const hreflang = LOCALE_META[code].hreflang;
    langs[hreflang] = `${baseUrl}?lang=${code}`;
  }
  return langs;
}

export function buildLanguageAlternates(path: string) {
  return {
    canonical: absolutePageUrl(path),
    languages: buildSitemapLanguages(path)
  };
}

export function buildWebsiteJsonLd(profile: SiteProfile) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: profile.seo?.siteTitle || profile.fullName,
    url: SITE_URL,
    description: profile.seo?.siteDescription || profile.shortBio || profile.headline,
    inLanguage: SUPPORTED_LOCALES,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/blog?search={search_term_string}`
      },
      'query-input': 'required name=search_term_string'
    }
  };
}

export function buildSiteNavigationJsonLd() {
  const navItems = [
    { name: 'Blog', description: 'Technical articles, guides & engineering notes', url: `${SITE_URL}/blog` },
    { name: 'Projects', description: 'Selected software projects and case studies', url: `${SITE_URL}/projects` },
    { name: 'Resume', description: 'Experience, skills, education and CV', url: `${SITE_URL}/resume` },
    { name: 'Contact', description: 'Get in touch for collaborations and inquiries', url: `${SITE_URL}/contact` }
  ];

  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: navItems.map((item, idx) => ({
      '@type': 'SiteNavigationElement',
      position: idx + 1,
      name: item.name,
      description: item.description,
      url: item.url
    }))
  };
}

export function buildPersonJsonLd(profile: SiteProfile) {
  const sameAs = Object.values(profile.socialLinks || {}).filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.fullName,
    jobTitle: profile.headline,
    description: profile.shortBio || profile.bio,
    url: SITE_URL,
    image: resolveMediaUrl(profile.avatarUrl) || undefined,
    email: profile.email ? `mailto:${profile.email}` : undefined,
    sameAs
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absolutePageUrl(item.path)
    }))
  };
}

export function buildBlogPostJsonLd(post: BlogPost, profile: SiteProfile) {
  const image =
    resolveMediaUrl(post.seo?.ogImageUrl || post.coverImageUrl) ||
    `${SITE_URL}/blog/${post.slug}/opengraph-image`;
  const detectedLang = detectTextLanguage([post.title, post.excerpt].join(' '));

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    inLanguage: detectedLang === 'unknown' ? 'en' : detectedLang,
    headline: post.seo?.metaTitle || post.title,
    description: post.seo?.metaDescription || post.excerpt,
    image: [image],
    datePublished: post.publishedAt || post.createdAt,
    dateModified: post.updatedAt || post.publishedAt || post.createdAt,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': absolutePageUrl(`/blog/${post.slug}`)
    },
    author: {
      '@type': 'Person',
      name: profile.fullName,
      url: SITE_URL
    },
    publisher: {
      '@type': 'Person',
      name: profile.fullName,
      url: SITE_URL
    },
    keywords: post.tags?.join(', '),
    articleSection: post.category,
    timeRequired: `PT${post.readingTimeMinutes || 1}M`
  };
}
