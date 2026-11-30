'use client';

import { Languages, Loader2, RotateCcw } from 'lucide-react';
import { useI18n } from '@/components/I18nProvider';
import { LOCALE_META, type Locale } from '@/lib/i18n/types';

export function TranslationBar({
  sourceLang,
  isTranslated,
  isTranslating,
  error,
  onTranslate,
  onShowOriginal
}: {
  sourceLang: Locale | 'unknown';
  isTranslated: boolean;
  isTranslating: boolean;
  error?: string | null;
  onTranslate: () => void;
  onShowOriginal: () => void;
}) {
  const { locale, t, autoTranslate, setAutoTranslate } = useI18n();

  // If the post/content is already written in the user's current language, no bar needed
  if (sourceLang === locale && !isTranslated && !isTranslating) {
    return null;
  }

  const targetName = LOCALE_META[locale].nativeName;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-xs">
      <div className="flex items-center gap-2 text-[var(--text-muted)]">
        {isTranslating ? (
          <>
            <Loader2 className="h-3.5 w-3.5 animate-spin text-[var(--text)]" />
            <span className="text-[var(--text)]">{t.translation.translating}</span>
          </>
        ) : error ? (
          <span className="text-red-500">{t.translation.translationError}</span>
        ) : isTranslated ? (
          <>
            <Languages className="h-3.5 w-3.5 text-emerald-500" />
            <span>{t.translation.translatedTo.replace('{lang}', targetName)}</span>
          </>
        ) : (
          <>
            <Languages className="h-3.5 w-3.5 text-[var(--text-muted)]" />
            <span>{t.translation.translateTo.replace('{lang}', targetName)}</span>
          </>
        )}
      </div>

      <div className="flex items-center gap-2.5">
        <label className="hidden sm:inline-flex cursor-pointer items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
          <input
            type="checkbox"
            checked={autoTranslate}
            onChange={(e) => setAutoTranslate(e.target.checked)}
            className="h-3.5 w-3.5 accent-[var(--accent)] rounded cursor-pointer"
          />
          <span>{t.translation.autoTranslate}</span>
        </label>

        {isTranslated ? (
          <button
            type="button"
            onClick={onShowOriginal}
            disabled={isTranslating}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface-hover)] disabled:opacity-50"
          >
            <RotateCcw className="h-3 w-3" />
            <span>{t.translation.showOriginal}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onTranslate}
            disabled={isTranslating}
            className="inline-flex items-center gap-1 rounded-lg bg-[var(--accent)] px-2.5 py-1 font-medium text-[var(--accent-fg)] transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            <Languages className="h-3 w-3" />
            <span>{error ? t.translation.retry : t.translation.translateBtn}</span>
          </button>
        )}
      </div>
    </div>
  );
}
