'use client';

import Link from 'next/link';
import { useI18n } from './I18nProvider';
import { useAutoTranslatedTexts } from '@/lib/i18n/useAutoTranslate';
import type { SiteProfile } from '@/lib/types';

export function Footer({ profile }: { profile: SiteProfile }) {
  const { t } = useI18n();
  const { texts: translatedHeadline } = useAutoTranslatedTexts([profile.headline || '']);

  const socials = [
    { label: 'GitHub', href: profile.socialLinks?.github },
    { label: 'LinkedIn', href: profile.socialLinks?.linkedin },
    { label: 'Telegram', href: profile.socialLinks?.telegram },
    { label: 'X / Twitter', href: profile.socialLinks?.twitter },
    { label: 'YouTube', href: profile.socialLinks?.youtube }
  ].filter((s) => Boolean(s.href));

  return (
    <footer className="mt-20 border-t border-[var(--border)]">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-10 text-sm text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="space-y-1">
          <p className="font-medium text-[var(--text)]">{profile.fullName}</p>
          <p className="text-xs">
            © {new Date().getFullYear()} · {translatedHeadline[0] || profile.headline}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs">
          <Link href="/blog" className="hover:text-[var(--text)]">
            {t.footer.blog}
          </Link>
          <Link href="/projects" className="hover:text-[var(--text)]">
            {t.footer.projects}
          </Link>
          <Link href="/resume" className="hover:text-[var(--text)]">
            {t.footer.resume}
          </Link>
          <Link href="/contact" className="hover:text-[var(--text)]">
            {t.footer.contact}
          </Link>
          <Link href="/feed.xml" className="hover:text-[var(--text)]">
            {t.footer.rss}
          </Link>
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text)]"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
