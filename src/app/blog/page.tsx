import type { Metadata } from 'next';
import { BlogListClient } from '@/components/BlogListClient';
import { JsonLd } from '@/components/JsonLd';
import { fetchBlogMeta, fetchBlogPosts } from '@/lib/api';
import { SITE_URL, buildBreadcrumbJsonLd, buildLanguageAlternates } from '@/lib/seo';

export const revalidate = 30;

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Engineering articles, system architecture notes, tutorials, and guides.',
  alternates: buildLanguageAlternates('/blog'),
  openGraph: {
    title: 'Blog',
    description: 'Engineering articles, system architecture notes, tutorials, and guides.',
    url: `${SITE_URL}/blog`
  }
};

export default async function BlogIndexPage({
  searchParams
}: {
  searchParams: Promise<{
    page?: string;
    category?: string;
    tag?: string;
    search?: string;
  }>;
}) {
  const sp = await searchParams;
  const page = Number(sp.page) || 1;
  const [{ items, meta }, blogMeta] = await Promise.all([
    fetchBlogPosts({
      page,
      limit: 12,
      category: sp.category,
      tag: sp.tag,
      search: sp.search
    }),
    fetchBlogMeta()
  ]);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' }
        ])}
      />
      <BlogListClient
        items={items}
        meta={meta}
        blogMeta={blogMeta}
        activeCategory={sp.category}
        activeTag={sp.tag}
        activeSearch={sp.search}
      />
    </>
  );
}
