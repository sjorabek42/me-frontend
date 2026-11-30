import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { ProjectDetailClient } from '@/components/ProjectDetailClient';
import { fetchProjectBySlug } from '@/lib/api';
import { SITE_URL, buildBreadcrumbJsonLd, buildLanguageAlternates, resolveMediaUrl } from '@/lib/seo';

export const revalidate = 60;

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await fetchProjectBySlug(slug);
  if (!project) return { title: 'Project Not Found' };

  const ogImage = resolveMediaUrl(project.coverImageUrl) || `${SITE_URL}/opengraph-image`;
  return {
    title: project.title,
    description: project.summary,
    alternates: buildLanguageAlternates(`/projects/${project.slug}`),
    openGraph: {
      title: project.title,
      description: project.summary,
      url: `${SITE_URL}/projects/${project.slug}`,
      images: [{ url: ogImage, width: 1200, height: 630, alt: project.title }]
    }
  };
}

export default async function ProjectDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await fetchProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Projects', path: '/projects' },
          { name: project.title, path: `/projects/${project.slug}` }
        ])}
      />
      <ProjectDetailClient project={project} />
    </>
  );
}
