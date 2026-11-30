import type { Metadata } from 'next';
import { cookies, headers } from 'next/headers';
import { JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { Footer } from '@/components/Footer';
import { I18nProvider } from '@/components/I18nProvider';
import { JsonLd } from '@/components/JsonLd';
import { Navbar } from '@/components/Navbar';
import { fetchPublicProfile } from '@/lib/api';
import { loadDictionary } from '@/lib/i18n/dictionaries';
import {
  LANG_COOKIE_NAME,
  LOCALE_META,
  detectVisitorLocale,
  isSupportedLocale,
  type Locale
} from '@/lib/i18n/types';
import {
  SITE_URL,
  buildLanguageAlternates,
  buildPersonJsonLd,
  buildSiteNavigationJsonLd,
  buildWebsiteJsonLd,
  resolveMediaUrl
} from '@/lib/seo';

const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap'
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap'
});

export async function generateMetadata(): Promise<Metadata> {
  const profile = await fetchPublicProfile();
  const title = profile.seo?.siteTitle || `${profile.fullName} — ${profile.headline}`;
  const description =
    profile.seo?.siteDescription ||
    profile.shortBio ||
    'Personal engineering blog, portfolio projects, resume, and contact.';
  const ogImage =
    resolveMediaUrl(profile.seo?.ogImageUrl || profile.coverImageUrl) ||
    `${SITE_URL}/opengraph-image`;

  const googleCode = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
  const yandexCode = process.env.NEXT_PUBLIC_YANDEX_VERIFICATION;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: title,
      template: `%s | ${profile.fullName}`
    },
    description,
    keywords: profile.seo?.keywords?.length
      ? profile.seo.keywords
      : ['Software Engineering', 'Blog', 'Portfolio', 'Resume', 'Node.js', 'TypeScript'],
    authors: [{ name: profile.fullName, url: SITE_URL }],
    creator: profile.fullName,
    alternates: {
      ...buildLanguageAlternates('/'),
      types: {
        'application/rss+xml': `${SITE_URL}/feed.xml`
      }
    },
    openGraph: {
      type: 'website',
      url: SITE_URL,
      siteName: profile.fullName,
      title,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage]
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1
      }
    },
    verification: {
      ...(googleCode ? { google: googleCode } : {}),
      ...(yandexCode ? { other: { 'yandex-verification': yandexCode } } : {})
    }
  };
}

export default async function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const [profile, cookieStore, headerStore] = await Promise.all([
    fetchPublicProfile(),
    cookies(),
    headers()
  ]);

  const savedCookie = cookieStore.get(LANG_COOKIE_NAME)?.value;
  const hasSavedCookie = isSupportedLocale(savedCookie);

  const initialLocale: Locale = hasSavedCookie
    ? savedCookie
    : detectVisitorLocale({
        acceptLanguage: headerStore.get('accept-language'),
        countryCode:
          headerStore.get('cf-ipcountry') ||
          headerStore.get('x-vercel-ip-country') ||
          headerStore.get('x-country-code')
      });

  const initialDictionary = await loadDictionary(initialLocale);
  const isRtl = Boolean(LOCALE_META[initialLocale].rtl);

  return (
    <html
      lang={initialLocale}
      dir={isRtl ? 'rtl' : 'ltr'}
      className={`${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen font-sans antialiased">
        <JsonLd data={buildWebsiteJsonLd(profile)} />
        <JsonLd data={buildSiteNavigationJsonLd()} />
        <JsonLd data={buildPersonJsonLd(profile)} />
        <I18nProvider
          initialLocale={initialLocale}
          hasSavedCookie={hasSavedCookie}
          initialDictionary={initialDictionary}
        >
          <Navbar ownerName={profile.fullName} />
          <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
            {children}
          </main>
          <Footer profile={profile} />
        </I18nProvider>
      </body>
    </html>
  );
}
