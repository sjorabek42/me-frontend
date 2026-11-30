'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Globe, Search } from 'lucide-react';
import { useI18n } from './I18nProvider';
import { LOCALE_META, SUPPORTED_LOCALES } from '@/lib/i18n/types';

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale, t, autoTranslate, setAutoTranslate } = useI18n();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener('mousedown', handleOutside);
    } else {
      setQuery('');
    }
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [open]);

  const filteredLocales = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SUPPORTED_LOCALES;
    return SUPPORTED_LOCALES.filter((code) => {
      const meta = LOCALE_META[code];
      return (
        meta.shortLabel.toLowerCase().includes(q) ||
        meta.nativeName.toLowerCase().includes(q) ||
        meta.englishName.toLowerCase().includes(q)
      );
    });
  }, [query]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={t.nav.language}
        aria-expanded={open}
        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface-hover)]"
      >
        <Globe className="h-3.5 w-3.5 text-[var(--text-muted)]" />
        <span>{LOCALE_META[locale].shortLabel}</span>
        {!compact && <ChevronDown className="h-3 w-3 text-[var(--text-muted)]" />}
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-60 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)] shadow-lg z-50"
        >
          <div className="border-b border-[var(--border)] p-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-[var(--text-muted)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.translation.searchLanguage}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] py-1.5 pl-8 pr-2.5 text-xs outline-none focus:border-[var(--text)]"
              />
            </div>
          </div>

          <div className="max-h-64 overflow-y-auto p-1">
            {filteredLocales.map((code) => {
              const meta = LOCALE_META[code];
              const active = locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  role="menuitemradio"
                  aria-checked={active}
                  onClick={() => {
                    setLocale(code);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                    active
                      ? 'bg-[var(--surface-hover)] font-semibold text-[var(--text)]'
                      : 'text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text)]'
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <span className="inline-block w-6 shrink-0 font-mono text-[10px] text-[var(--text-muted)]">
                      {meta.shortLabel}
                    </span>
                    <span className="truncate">{meta.nativeName}</span>
                  </span>
                  {active && <Check className="h-3.5 w-3.5 shrink-0 text-[var(--text)]" />}
                </button>
              );
            })}
          </div>

          <div className="border-t border-[var(--border)] px-3 py-2">
            <label className="flex cursor-pointer items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
              <span>{t.translation.autoTranslate}</span>
              <input
                type="checkbox"
                checked={autoTranslate}
                onChange={(e) => setAutoTranslate(e.target.checked)}
                className="h-3.5 w-3.5 accent-[var(--accent)] rounded cursor-pointer"
              />
            </label>
          </div>
        </div>
      )}
    </div>
  );
}
