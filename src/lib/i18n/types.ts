export type Locale =
  | 'uz'
  | 'en'
  | 'ru'
  | 'zh'
  | 'es'
  | 'hi'
  | 'ar'
  | 'fr'
  | 'bn'
  | 'pt'
  | 'id'
  | 'ur'
  | 'de'
  | 'ja'
  | 'tr'
  | 'ko'
  | 'vi'
  | 'it'
  | 'fa'
  | 'mr'
  | 'te'
  | 'ta'
  | 'sw';

export const SUPPORTED_LOCALES: Locale[] = [
  'uz',
  'en',
  'ru',
  'zh',
  'es',
  'hi',
  'ar',
  'fr',
  'bn',
  'pt',
  'id',
  'ur',
  'de',
  'ja',
  'tr',
  'ko',
  'vi',
  'it',
  'fa',
  'mr',
  'te',
  'ta',
  'sw'
];

export const LANG_COOKIE_NAME = 'pf_lang';
export const LANG_STORAGE_KEY = 'pf_lang';
export const AUTO_TRANSLATE_STORAGE_KEY = 'pf_auto_translate';

export interface LocaleMeta {
  code: Locale;
  shortLabel: string;
  nativeName: string;
  englishName: string;
  dateLocale: string;
  hreflang: string;
  rtl?: boolean;
  googleCode: string;
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  uz: {
    code: 'uz',
    shortLabel: 'UZ',
    nativeName: "O'zbekcha",
    englishName: 'Uzbek',
    dateLocale: 'uz-UZ',
    hreflang: 'uz',
    googleCode: 'uz'
  },
  en: {
    code: 'en',
    shortLabel: 'EN',
    nativeName: 'English',
    englishName: 'English',
    dateLocale: 'en-US',
    hreflang: 'en',
    googleCode: 'en'
  },
  ru: {
    code: 'ru',
    shortLabel: 'RU',
    nativeName: 'Русский',
    englishName: 'Russian',
    dateLocale: 'ru-RU',
    hreflang: 'ru',
    googleCode: 'ru'
  },
  zh: {
    code: 'zh',
    shortLabel: 'ZH',
    nativeName: '中文',
    englishName: 'Mandarin Chinese',
    dateLocale: 'zh-CN',
    hreflang: 'zh',
    googleCode: 'zh-CN'
  },
  es: {
    code: 'es',
    shortLabel: 'ES',
    nativeName: 'Español',
    englishName: 'Spanish',
    dateLocale: 'es-ES',
    hreflang: 'es',
    googleCode: 'es'
  },
  hi: {
    code: 'hi',
    shortLabel: 'HI',
    nativeName: 'हिन्दी',
    englishName: 'Hindi',
    dateLocale: 'hi-IN',
    hreflang: 'hi',
    googleCode: 'hi'
  },
  ar: {
    code: 'ar',
    shortLabel: 'AR',
    nativeName: 'العربية',
    englishName: 'Arabic',
    dateLocale: 'ar-EG',
    hreflang: 'ar',
    rtl: true,
    googleCode: 'ar'
  },
  fr: {
    code: 'fr',
    shortLabel: 'FR',
    nativeName: 'Français',
    englishName: 'French',
    dateLocale: 'fr-FR',
    hreflang: 'fr',
    googleCode: 'fr'
  },
  bn: {
    code: 'bn',
    shortLabel: 'BN',
    nativeName: 'বাংলা',
    englishName: 'Bengali',
    dateLocale: 'bn-BD',
    hreflang: 'bn',
    googleCode: 'bn'
  },
  pt: {
    code: 'pt',
    shortLabel: 'PT',
    nativeName: 'Português',
    englishName: 'Portuguese',
    dateLocale: 'pt-BR',
    hreflang: 'pt',
    googleCode: 'pt'
  },
  id: {
    code: 'id',
    shortLabel: 'ID',
    nativeName: 'Bahasa Indonesia',
    englishName: 'Indonesian',
    dateLocale: 'id-ID',
    hreflang: 'id',
    googleCode: 'id'
  },
  ur: {
    code: 'ur',
    shortLabel: 'UR',
    nativeName: 'اردو',
    englishName: 'Urdu',
    dateLocale: 'ur-PK',
    hreflang: 'ur',
    rtl: true,
    googleCode: 'ur'
  },
  de: {
    code: 'de',
    shortLabel: 'DE',
    nativeName: 'Deutsch',
    englishName: 'German',
    dateLocale: 'de-DE',
    hreflang: 'de',
    googleCode: 'de'
  },
  ja: {
    code: 'ja',
    shortLabel: 'JA',
    nativeName: '日本語',
    englishName: 'Japanese',
    dateLocale: 'ja-JP',
    hreflang: 'ja',
    googleCode: 'ja'
  },
  tr: {
    code: 'tr',
    shortLabel: 'TR',
    nativeName: 'Türkçe',
    englishName: 'Turkish',
    dateLocale: 'tr-TR',
    hreflang: 'tr',
    googleCode: 'tr'
  },
  ko: {
    code: 'ko',
    shortLabel: 'KO',
    nativeName: '한국어',
    englishName: 'Korean',
    dateLocale: 'ko-KR',
    hreflang: 'ko',
    googleCode: 'ko'
  },
  vi: {
    code: 'vi',
    shortLabel: 'VI',
    nativeName: 'Tiếng Việt',
    englishName: 'Vietnamese',
    dateLocale: 'vi-VN',
    hreflang: 'vi',
    googleCode: 'vi'
  },
  it: {
    code: 'it',
    shortLabel: 'IT',
    nativeName: 'Italiano',
    englishName: 'Italian',
    dateLocale: 'it-IT',
    hreflang: 'it',
    googleCode: 'it'
  },
  fa: {
    code: 'fa',
    shortLabel: 'FA',
    nativeName: 'فارسی',
    englishName: 'Persian',
    dateLocale: 'fa-IR',
    hreflang: 'fa',
    rtl: true,
    googleCode: 'fa'
  },
  mr: {
    code: 'mr',
    shortLabel: 'MR',
    nativeName: 'मराठी',
    englishName: 'Marathi',
    dateLocale: 'mr-IN',
    hreflang: 'mr',
    googleCode: 'mr'
  },
  te: {
    code: 'te',
    shortLabel: 'TE',
    nativeName: 'తెలుగు',
    englishName: 'Telugu',
    dateLocale: 'te-IN',
    hreflang: 'te',
    googleCode: 'te'
  },
  ta: {
    code: 'ta',
    shortLabel: 'TA',
    nativeName: 'தமிழ்',
    englishName: 'Tamil',
    dateLocale: 'ta-IN',
    hreflang: 'ta',
    googleCode: 'ta'
  },
  sw: {
    code: 'sw',
    shortLabel: 'SW',
    nativeName: 'Kiswahili',
    englishName: 'Swahili',
    dateLocale: 'sw-KE',
    hreflang: 'sw',
    googleCode: 'sw'
  }
};

const LOCALE_SET = new Set<string>(SUPPORTED_LOCALES);

export function isSupportedLocale(value: unknown): value is Locale {
  return typeof value === 'string' && LOCALE_SET.has(value);
}

const COUNTRY_TO_LOCALE: Record<string, Locale> = {
  UZ: 'uz',
  RU: 'ru',
  BY: 'ru',
  CN: 'zh',
  TW: 'zh',
  SG: 'zh',
  HK: 'zh',
  ES: 'es',
  MX: 'es',
  AR: 'es',
  CO: 'es',
  CL: 'es',
  PE: 'es',
  IN: 'hi',
  SA: 'ar',
  EG: 'ar',
  AE: 'ar',
  IQ: 'ar',
  JO: 'ar',
  LB: 'ar',
  MA: 'ar',
  DZ: 'ar',
  TN: 'ar',
  KW: 'ar',
  QA: 'ar',
  FR: 'fr',
  BE: 'fr',
  SN: 'fr',
  CI: 'fr',
  BD: 'bn',
  BR: 'pt',
  PT: 'pt',
  AO: 'pt',
  MZ: 'pt',
  ID: 'id',
  PK: 'ur',
  DE: 'de',
  AT: 'de',
  CH: 'de',
  JP: 'ja',
  TR: 'tr',
  KR: 'ko',
  VN: 'vi',
  IT: 'it',
  IR: 'fa',
  AF: 'fa',
  TJ: 'fa',
  KE: 'sw',
  TZ: 'sw',
  UG: 'sw'
};

const TIMEZONE_TO_LOCALE: Record<string, Locale> = {
  'Asia/Tashkent': 'uz',
  'Asia/Samarkand': 'uz',
  'Europe/Moscow': 'ru',
  'Asia/Yekaterinburg': 'ru',
  'Asia/Novosibirsk': 'ru',
  'Asia/Vladivostok': 'ru',
  'Asia/Shanghai': 'zh',
  'Asia/Taipei': 'zh',
  'Asia/Singapore': 'zh',
  'America/Mexico_City': 'es',
  'Europe/Madrid': 'es',
  'America/Argentina/Buenos_Aires': 'es',
  'Asia/Kolkata': 'hi',
  'Asia/Calcutta': 'hi',
  'Africa/Cairo': 'ar',
  'Asia/Riyadh': 'ar',
  'Asia/Dubai': 'ar',
  'Europe/Paris': 'fr',
  'America/Montreal': 'fr',
  'Asia/Dhaka': 'bn',
  'America/Sao_Paulo': 'pt',
  'Europe/Lisbon': 'pt',
  'Asia/Jakarta': 'id',
  'Asia/Karachi': 'ur',
  'Europe/Berlin': 'de',
  'Europe/Zurich': 'de',
  'Europe/Vienna': 'de',
  'Asia/Tokyo': 'ja',
  'Europe/Istanbul': 'tr',
  'Asia/Seoul': 'ko',
  'Asia/Ho_Chi_Minh': 'vi',
  'Asia/Saigon': 'vi',
  'Europe/Rome': 'it',
  'Asia/Tehran': 'fa',
  'Asia/Kabul': 'fa',
  'Asia/Dushanbe': 'fa',
  'Africa/Nairobi': 'sw',
  'Africa/Dar_es_Salaam': 'sw'
};

function matchLanguageTag(tag: string): Locale | null {
  const clean = tag.trim().toLowerCase();
  if (!clean) return null;
  const base = clean.split('-')[0];
  if (base === 'prs' || base === 'tg') return 'fa';
  if (base === 'in') return 'id';
  if (isSupportedLocale(base)) return base;
  return null;
}

/**
 * Detects the best initial locale for a first-time visitor using:
 * 1. Explicit browser/phone languages (non-English first, or English if matched)
 * 2. Country header (Cloudflare / Vercel / Nginx GeoIP)
 * 3. Browser timezone
 * 4. Fallback to 'en'
 */
export function detectVisitorLocale(params: {
  acceptLanguage?: string | null;
  countryCode?: string | null;
  browserLanguages?: readonly string[];
  timeZone?: string | null;
}): Locale {
  const langs: string[] = [];

  if (params.browserLanguages && params.browserLanguages.length > 0) {
    langs.push(...params.browserLanguages);
  }

  if (params.acceptLanguage) {
    const parsed = params.acceptLanguage
      .split(',')
      .map((part) => part.split(';')[0]?.trim())
      .filter(Boolean) as string[];
    langs.push(...parsed);
  }

  // 1. Prefer explicit non-English browser/phone language if supported
  let sawEnglish = false;
  for (const tag of langs) {
    const matched = matchLanguageTag(tag);
    if (matched && matched !== 'en') return matched;
    if (matched === 'en') sawEnglish = true;
  }

  // 2. Check country code from edge/proxy headers (helps when Chrome defaults to en-US)
  const country = params.countryCode?.trim().toUpperCase();
  if (country && COUNTRY_TO_LOCALE[country]) {
    return COUNTRY_TO_LOCALE[country];
  }

  // 3. Check timezone
  const tz = params.timeZone?.trim();
  if (tz && TIMEZONE_TO_LOCALE[tz]) {
    return TIMEZONE_TO_LOCALE[tz];
  }

  if (sawEnglish) return 'en';
  return 'en';
}

/**
 * Fast, accurate script + keyword language detector for dynamic text.
 */
export function detectTextLanguage(text: string): Locale | 'unknown' {
  const sample = text.trim();
  if (!sample) return 'unknown';

  // Japanese (Hiragana / Katakana)
  if (/[\u3040-\u309F\u30A0-\u30FF]/.test(sample)) return 'ja';
  // Korean (Hangul)
  if (/[\uAC00-\uD7AF\u1100-\u11FF]/.test(sample)) return 'ko';
  // Chinese (CJK Unified Ideographs without Kana/Hangul)
  if (/[\u4E00-\u9FFF]/.test(sample)) return 'zh';
  // Bengali
  if (/[\u0980-\u09FF]/.test(sample)) return 'bn';
  // Telugu
  if (/[\u0C00-\u0C7F]/.test(sample)) return 'te';
  // Tamil
  if (/[\u0B80-\u0BFF]/.test(sample)) return 'ta';
  // Devanagari (Hindi vs Marathi)
  if (/[\u0900-\u097F]/.test(sample)) {
    if (/[ळ]/.test(sample) || /\b(आहे|आणि|नाही|माझ्या|मराठी)\b/.test(sample)) {
      return 'mr';
    }
    return 'hi';
  }
  // Arabic script (Arabic vs Persian vs Urdu)
  if (/[\u0600-\u06FF]/.test(sample)) {
    if (/[ٹڈڑںےھ]/.test(sample)) return 'ur';
    if (/[پچژگ]/.test(sample)) return 'fa';
    return 'ar';
  }
  // Cyrillic (Uzbek vs Russian)
  const cyrillicMatches = sample.match(/[\u0400-\u04FF]/g) || [];
  const latinMatches = sample.match(/[A-Za-zÀ-ÖØ-öø-ÿ]/g) || [];
  if (cyrillicMatches.length > latinMatches.length && cyrillicMatches.length >= 6) {
    if (/[ўқғҳЎҚҒҲ]/.test(sample)) return 'uz';
    return 'ru';
  }

  // Latin-script languages
  if (latinMatches.length >= 6) {
    const lower = ` ${sample.toLowerCase()} `;
    // Vietnamese diacritics
    if (/[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i.test(sample)) {
      if (/[ăđơư]/i.test(sample)) return 'vi';
    }
    // Turkish specific letters
    if (/[ğüşöçıİĞÜŞÖÇ]/.test(sample) && /[ğışç]/i.test(sample)) return 'tr';
    // Uzbek Latin markers
    let uzScore = 0;
    if (/[og]['’‘`ʼ]/i.test(sample)) uzScore += 3;
    const uzMarkers = [' va ', ' uchun ', ' bilan ', ' yoki ', ' ham ', ' bu ', ' shu ', ' qanday ', ' haqida ', ' loyiha', ' maqola'];
    for (const m of uzMarkers) {
      if (lower.includes(m)) uzScore += 1;
    }
    if (uzScore >= 2) return 'uz';

    // German
    if (/[äöüß]/i.test(sample) || /\b(und|der|die|das|für|mit|über)\b/i.test(lower)) return 'de';
    // French
    if (/[àâçéèêëîïôûùüÿœæ]/i.test(sample) && /\b(le|la|les|des|pour|avec|dans)\b/i.test(lower)) return 'fr';
    // Portuguese
    if (/[ãõç]/i.test(sample) && /\b(para|com|uma|não|são)\b/i.test(lower)) return 'pt';
    // Spanish
    if (/[ñ¿¡]/i.test(sample) || /\b(para|con|una|los|las|por|sobre)\b/i.test(lower)) return 'es';
    // Italian
    if (/\b(che|per|con|una|degli|della|nel)\b/i.test(lower)) return 'it';
    // Indonesian
    if (/\b(yang|dan|untuk|dengan|dari|ini|pada)\b/i.test(lower)) return 'id';
    // Swahili
    if (/\b(kwa|katika|kwenye|hii|yake|na)\b/i.test(lower) && /\b(sana|zaidi|habari|mradi)\b/i.test(lower)) return 'sw';

    return 'en';
  }

  return 'unknown';
}
