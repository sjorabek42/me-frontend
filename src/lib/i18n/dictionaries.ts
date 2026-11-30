import type { Dictionary } from './dictionaryType';
import en from './locales/en';
import type { Locale } from './types';

export type { Dictionary };

const dictCache = new Map<Locale, Dictionary>([['en', en]]);

const loaders: Record<Locale, () => Promise<{ default: Dictionary }>> = {
  uz: () => import('./locales/uz'),
  en: () => import('./locales/en'),
  ru: () => import('./locales/ru'),
  zh: () => import('./locales/zh'),
  es: () => import('./locales/es'),
  hi: () => import('./locales/hi'),
  ar: () => import('./locales/ar'),
  fr: () => import('./locales/fr'),
  bn: () => import('./locales/bn'),
  pt: () => import('./locales/pt'),
  id: () => import('./locales/id'),
  ur: () => import('./locales/ur'),
  de: () => import('./locales/de'),
  ja: () => import('./locales/ja'),
  tr: () => import('./locales/tr'),
  ko: () => import('./locales/ko'),
  vi: () => import('./locales/vi'),
  it: () => import('./locales/it'),
  fa: () => import('./locales/fa'),
  mr: () => import('./locales/mr'),
  te: () => import('./locales/te'),
  ta: () => import('./locales/ta'),
  sw: () => import('./locales/sw')
};

export function getCachedDictionary(locale: Locale): Dictionary {
  return dictCache.get(locale) || en;
}

export async function loadDictionary(locale: Locale): Promise<Dictionary> {
  const cached = dictCache.get(locale);
  if (cached) return cached;
  try {
    const mod = await loaders[locale]();
    dictCache.set(locale, mod.default);
    return mod.default;
  } catch {
    return en;
  }
}
