import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BlogPostClient } from '@/components/BlogPostClient';
import { JsonLd } from '@/components/JsonLd';
import {
  fetchBlogPostBySlug,
  fetchPostComments,
  fetchPublicProfile
} from '@/lib/api';
import {
  SITE_URL,
  buildBlogPostJsonLd,
  buildBreadcrumbJsonLd,
  buildSitemapLanguages,
  resolveMediaUrl
} from '@/lib/seo';

export const revalidate = 30;

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [post, profile] = await Promise.all([
    fetchBlogPostBySlug(slug, false),
    fetchPublicProfile()
  ]);

  if (!post) {
    return { title: 'Post Not Found' };
  }

  const title = post.seo?.metaTitle || post.title;
  const description = post.seo?.metaDescription || post.excerpt || post.title;
  const canonical = post.seo?.canonicalUrl || `${SITE_URL}/blog/${post.slug}`;
  const ogImage =
    resolveMediaUrl(post.seo?.ogImageUrl || post.coverImageUrl) ||
    `${SITE_URL}/blog/${post.slug}/opengraph-image`;

  return {
    title,
    description,
    keywords: post.tags,
    authors: [{ name: profile.fullName, url: SITE_URL }],
    alternates: {
      canonical,
      languages: buildSitemapLanguages(`/blog/${post.slug}`)
    },
    openGraph: {
      type: 'article',
      url: `${SITE_URL}/blog/${post.slug}`,
      title,
      description,
      publishedTime: post.publishedAt || post.createdAt,
      modifiedTime: post.updatedAt || post.publishedAt || post.createdAt,
      tags: post.tags,
      section: post.category,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage]
    }
  };
}

export default async function BlogPostPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, profile, comments] = await Promise.all([
    fetchBlogPostBySlug(slug, false),
    fetchPublicProfile(),
    fetchPostComments(slug)
  ]);

  if (!post) notFound();

  return (
    <>
      <JsonLd data={buildBlogPostJsonLd(post, profile)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: post.title, path: `/blog/${post.slug}` }
        ])}
      />
      <BlogPostClient post={post} comments={comments} />
    </>
  );
}
