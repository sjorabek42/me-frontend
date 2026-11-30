'use client';

import { ContactForm } from '@/components/ContactForm';
import { useI18n } from '@/components/I18nProvider';
import { NewsletterForm } from '@/components/NewsletterForm';
import { useAutoTranslatedTexts } from '@/lib/i18n/useAutoTranslate';
import type { SiteProfile } from '@/lib/types';

export function ContactClient({ profile }: { profile: SiteProfile }) {
  const { t } = useI18n();
  const { texts: trLocation } = useAutoTranslatedTexts([profile.location || '']);

  return (
    <div className="mx-auto max-w-3xl space-y-12">
      <header className="space-y-2 border-b border-[var(--border)] pb-6">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {t.contact.title}
        </h1>
        <p className="text-sm text-[var(--text-muted)]">{t.contact.subtitle}</p>
        {(profile.email || profile.location) && (
          <div className="flex flex-wrap gap-4 pt-2 text-xs text-[var(--text-muted)]">
            {profile.email && (
              <span>
                {t.contact.emailLabel} {profile.email}
              </span>
            )}
            {profile.location && (
              <span>
                {t.contact.locationLabel} {trLocation[0] || profile.location}
              </span>
            )}
          </div>
        )}
      </header>

      <ContactForm />

      <section className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-6 space-y-3">
        <h2 className="text-sm font-semibold">{t.contact.newsletterTitle}</h2>
        <p className="text-xs text-[var(--text-muted)]">{t.contact.newsletterDesc}</p>
        <NewsletterForm />
      </section>
    </div>
  );
}
