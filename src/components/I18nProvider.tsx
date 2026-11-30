'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react';
import {
  getCachedDictionary,
  loadDictionary,
  type Dictionary
} from '@/lib/i18n/dictionaries';
import {
  AUTO_TRANSLATE_STORAGE_KEY,
  LANG_COOKIE_NAME,
  LANG_STORAGE_KEY,
  LOCALE_META,
  detectVisitorLocale,
  isSupportedLocale,
  type Locale
} from '@/lib/i18n/types';

interface I18nContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: Dictionary;
  autoTranslate: boolean;
  setAutoTranslate: (next: boolean) => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

function writeLocaleCookie(locale: Locale) {
  try {
    document.cookie = `${LANG_COOKIE_NAME}=${locale}; path=/; max-age=31536000; SameSite=Lax`;
  } catch {
    // Ignore cookie errors in restricted environments
  }
}

function applyHtmlLocaleAttrs(locale: Locale) {
  document.documentElement.lang = locale;
  document.documentElement.dir = LOCALE_META[locale].rtl ? 'rtl' : 'ltr';
}

export function I18nProvider({
  initialLocale,
  hasSavedCookie,
  initialDictionary,
  children
}: {
  initialLocale: Locale;
  hasSavedCookie: boolean;
  initialDictionary?: Dictionary;
  children: React.ReactNode;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const [dict, setDict] = useState<Dictionary>(
    () => initialDictionary || getCachedDictionary(initialLocale)
  );
  const [autoTranslate, setAutoTranslateState] = useState<boolean>(true);

  const activateLocale = useCallback((target: Locale) => {
    setLocaleState(target);
    applyHtmlLocaleAttrs(target);
    void loadDictionary(target).then((loaded) => {
      setDict(loaded);
    });
  }, []);

  useEffect(() => {
    try {
      const savedAuto = localStorage.getItem(AUTO_TRANSLATE_STORAGE_KEY);
      if (savedAuto === 'false') {
        setAutoTranslateState(false);
      } else if (savedAuto === 'true') {
        setAutoTranslateState(true);
      } else {
        localStorage.setItem(AUTO_TRANSLATE_STORAGE_KEY, 'true');
      }
    } catch {
      // Ignore storage errors
    }

    try {
      // 1. Check ?lang= query param (SEO / shared localized URLs)
      const urlLang = new URLSearchParams(window.location.search).get('lang');
      if (isSupportedLocale(urlLang)) {
        activateLocale(urlLang);
        localStorage.setItem(LANG_STORAGE_KEY, urlLang);
        writeLocaleCookie(urlLang);
        return;
      }

      // 2. Check saved preference
      const savedLang = localStorage.getItem(LANG_STORAGE_KEY);
      if (isSupportedLocale(savedLang)) {
        activateLocale(savedLang);
        writeLocaleCookie(savedLang);
        return;
      }

      if (hasSavedCookie && isSupportedLocale(initialLocale)) {
        localStorage.setItem(LANG_STORAGE_KEY, initialLocale);
        activateLocale(initialLocale);
        return;
      }

      // 3. First-time visitor detection
      const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const detected = detectVisitorLocale({
        browserLanguages: navigator.languages?.length
          ? navigator.languages
          : navigator.language
            ? [navigator.language]
            : [],
        timeZone
      });

      const finalLocale =
        initialLocale !== 'en' && detected === 'en' ? initialLocale : detected;

      activateLocale(finalLocale);
      localStorage.setItem(LANG_STORAGE_KEY, finalLocale);
      writeLocaleCookie(finalLocale);
    } catch {
      applyHtmlLocaleAttrs(initialLocale);
    }
  }, [activateLocale, hasSavedCookie, initialLocale]);

  const setLocale = useCallback(
    (next: Locale) => {
      activateLocale(next);
      try {
        localStorage.setItem(LANG_STORAGE_KEY, next);
        writeLocaleCookie(next);
      } catch {
        // Ignore storage errors
      }
    },
    [activateLocale]
  );

  const setAutoTranslate = useCallback((next: boolean) => {
    setAutoTranslateState(next);
    try {
      localStorage.setItem(AUTO_TRANSLATE_STORAGE_KEY, next ? 'true' : 'false');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      setLocale,
      t: dict,
      autoTranslate,
      setAutoTranslate
    }),
    [locale, setLocale, dict, autoTranslate, setAutoTranslate]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return ctx;
}
