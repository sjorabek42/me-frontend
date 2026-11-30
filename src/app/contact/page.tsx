import type { Metadata } from 'next';
import { ContactClient } from '@/components/ContactClient';
import { JsonLd } from '@/components/JsonLd';
import { fetchPublicProfile } from '@/lib/api';
import { SITE_URL, buildBreadcrumbJsonLd, buildLanguageAlternates } from '@/lib/seo';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch for backend architecture, web development, consulting, or collaborations.',
  alternates: buildLanguageAlternates('/contact'),
  openGraph: {
    title: 'Contact',
    description: 'Get in touch for engineering projects, consulting, or inquiries.',
    url: `${SITE_URL}/contact`
  }
};

export default async function ContactPage() {
  const profile = await fetchPublicProfile();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' }
        ])}
      />
      <ContactClient profile={profile} />
    </>
  );
}
