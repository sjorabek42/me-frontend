import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { ResumeClient } from '@/components/ResumeClient';
import { fetchResume } from '@/lib/api';
import { SITE_URL, buildBreadcrumbJsonLd, buildLanguageAlternates } from '@/lib/seo';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Resume',
  description: 'Work experience, technical skills, education, and certifications.',
  alternates: buildLanguageAlternates('/resume'),
  openGraph: {
    title: 'Resume & CV',
    description: 'Work experience, technical skills, education, and certifications.',
    url: `${SITE_URL}/resume`
  }
};

export default async function ResumePage() {
  const resume = await fetchResume();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Resume', path: '/resume' }
        ])}
      />
      <ResumeClient resume={resume} />
    </>
  );
}
