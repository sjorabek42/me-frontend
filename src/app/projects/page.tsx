import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { ProjectsListClient } from '@/components/ProjectsListClient';
import { fetchProjects } from '@/lib/api';
import { SITE_URL, buildBreadcrumbJsonLd, buildLanguageAlternates } from '@/lib/seo';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Software engineering projects, case studies, open-source tools, and production systems.',
  alternates: buildLanguageAlternates('/projects'),
  openGraph: {
    title: 'Projects',
    description: 'Software engineering projects, case studies, and production systems.',
    url: `${SITE_URL}/projects`
  }
};

export default async function ProjectsPage() {
  const { items: projects } = await fetchProjects({ limit: 50 });

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Projects', path: '/projects' }
        ])}
      />
      <ProjectsListClient projects={projects} />
    </>
  );
}
