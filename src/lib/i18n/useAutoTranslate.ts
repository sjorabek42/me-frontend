'use client';

import { startTransition, useEffect, useMemo, useState } from 'react';
import { useI18n } from '@/components/I18nProvider';
import { translateTexts } from './translateClient';
import { detectTextLanguage } from './types';

export function useAutoTranslatedTexts(
  originals: string[],
  options?: { enabled?: boolean }
): {
  texts: string[];
  isTranslating: boolean;
} {
  const { locale, autoTranslate } = useI18n();
  const shouldTranslate = options?.enabled ?? autoTranslate;

  const signature = useMemo(() => originals.join('\u0001'), [originals]);
  const [translated, setTranslated] = useState<string[]>(originals);
  const [isTranslating, setIsTranslating] = useState(false);

  useEffect(() => {
    setTranslated(originals);
    if (!shouldTranslate || originals.length === 0) {
      setIsTranslating(false);
      return;
    }

    const needsAny = originals.some((text) => {
      if (!text.trim()) return false;
      return detectTextLanguage(text) !== locale;
    });

    if (!needsAny) {
      setIsTranslating(false);
      return;
    }

    let cancelled = false;
    setIsTranslating(true);

    translateTexts(originals, locale, 'auto')
      .then((res) => {
        if (!cancelled) {
          startTransition(() => {
            setTranslated(res);
          });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setTranslated(originals);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsTranslating(false);
        }
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale, shouldTranslate, signature]);

  return { texts: shouldTranslate ? translated : originals, isTranslating };
}
