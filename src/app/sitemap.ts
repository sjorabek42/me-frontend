import type { MetadataRoute } from 'next';
import { fetchBlogPosts, fetchProjects } from '@/lib/api';
import { SITE_URL, buildSitemapLanguages } from '@/lib/seo';

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [postsRes, projectsRes] = await Promise.all([
    fetchBlogPosts({ limit: 100 }),
    fetchProjects({ limit: 100 })
  ]);

  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
      alternates: { languages: buildSitemapLanguages('/') }
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.9,
      alternates: { languages: buildSitemapLanguages('/blog') }
    },
    {
      url: `${SITE_URL}/projects`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
      alternates: { languages: buildSitemapLanguages('/projects') }
    },
    {
      url: `${SITE_URL}/resume`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
      alternates: { languages: buildSitemapLanguages('/resume') }
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.75,
      alternates: { languages: buildSitemapLanguages('/contact') }
    }
  ];

  const postRoutes: MetadataRoute.Sitemap = postsRes.items.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt || post.publishedAt || post.createdAt),
    changeFrequency: 'weekly',
    priority: post.featured ? 0.85 : 0.75,
    alternates: { languages: buildSitemapLanguages(`/blog/${post.slug}`) }
  }));

  const projectRoutes: MetadataRoute.Sitemap = projectsRes.items.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    lastModified: new Date(project.updatedAt || project.createdAt),
    changeFrequency: 'monthly',
    priority: project.featured ? 0.8 : 0.7,
    alternates: { languages: buildSitemapLanguages(`/projects/${project.slug}`) }
  }));

  return [...staticRoutes, ...postRoutes, ...projectRoutes];
}
