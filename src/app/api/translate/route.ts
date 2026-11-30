import { NextResponse } from 'next/server';
import { LOCALE_META, isSupportedLocale, type Locale } from '@/lib/i18n/types';

export const runtime = 'nodejs';

interface TranslateRequestBody {
  texts?: unknown;
  targetLang?: unknown;
  sourceLang?: unknown;
}

const MAX_CACHE_ENTRIES = 10000;
const translationCache = new Map<string, string>();

function getCached(key: string): string | undefined {
  const val = translationCache.get(key);
  if (val !== undefined) {
    translationCache.delete(key);
    translationCache.set(key, val);
  }
  return val;
}

function setCached(key: string, value: string): void {
  if (translationCache.size >= MAX_CACHE_ENTRIES) {
    const firstKey = translationCache.keys().next().value;
    if (firstKey !== undefined) {
      translationCache.delete(firstKey);
    }
  }
  translationCache.set(key, value);
}

function protectTokens(input: string): {
  masked: string;
  tokens: string[];
} {
  const tokens: string[] = [];
  const pushToken = (match: string) => {
    const idx = tokens.length;
    tokens.push(match);
    return `[[PH_${idx}]]`;
  };

  let masked = input;
  masked = masked.replace(/```[\s\S]*?```/g, pushToken);
  masked = masked.replace(/`[^`\n]+`/g, pushToken);
  masked = masked.replace(/<\/?[a-zA-Z][a-zA-Z0-9-]*(?:\s+[^>]*)?>/g, pushToken);
  masked = masked.replace(/https?:\/\/[^\s<>()[\]"']+/g, pushToken);

  return { masked, tokens };
}

function restoreTokens(translated: string, tokens: string[]): string {
  if (tokens.length === 0) return translated;
  return translated.replace(/\[\s*\[\s*PH_(\d+)\s*\]\s*\]/gi, (full, idxStr) => {
    const idx = Number(idxStr);
    return tokens[idx] !== undefined ? tokens[idx] : full;
  });
}

function splitIntoChunks(text: string, maxLen = 2800): string[] {
  if (text.length <= maxLen) return [text];
  const chunks: string[] = [];
  const paragraphs = text.split(/(\n{2,})/);
  let current = '';

  for (const part of paragraphs) {
    if ((current + part).length > maxLen && current.length > 0) {
      chunks.push(current);
      current = part;
    } else {
      current += part;
    }
  }
  if (current.length > 0) chunks.push(current);

  const finalChunks: string[] = [];
  for (const c of chunks) {
    if (c.length <= maxLen) {
      finalChunks.push(c);
    } else {
      for (let i = 0; i < c.length; i += maxLen) {
        finalChunks.push(c.slice(i, i + maxLen));
      }
    }
  }
  return finalChunks;
}

async function translateBatchWithGemini(
  texts: string[],
  targetLang: Locale,
  apiKey: string
): Promise<string[] | null> {
  try {
    const meta = LOCALE_META[targetLang];
    const prompt = [
      `You are a professional technical translator specializing in software engineering blogs and portfolios.`,
      `Translate each item in the input JSON array into ${meta.englishName} (${meta.nativeName}).`,
      `Rules:`,
      `1. Preserve all placeholders like [[PH_0]], [[PH_1]] exactly as they are.`,
      `2. Keep software engineering terms, library names, and brand names accurate and natural.`,
      `3. Return ONLY a valid JSON array of strings with the exact same length (${texts.length}) and order. No markdown fences or extra text.`,
      `Input JSON:`,
      JSON.stringify(texts)
    ].join('\n');

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.1,
            responseMimeType: 'application/json'
          }
        })
      }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const raw = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!raw) return null;
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed) && parsed.length === texts.length) {
      return parsed.map((item, i) => (typeof item === 'string' ? item : texts[i]));
    }
    return null;
  } catch {
    return null;
  }
}

async function translateBatchWithOpenAI(
  texts: string[],
  targetLang: Locale,
  apiKey: string
): Promise<string[] | null> {
  try {
    const meta = LOCALE_META[targetLang];
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        temperature: 0.1,
        messages: [
          {
            role: 'system',
            content: `Translate each string in the JSON array into ${meta.englishName} (${meta.nativeName}). Preserve [[PH_n]] placeholders verbatim. Return ONLY a JSON object {"translations": [...] } with the exact same length.`
          },
          {
            role: 'user',
            content: JSON.stringify(texts)
          }
        ],
        response_format: { type: 'json_object' }
      })
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const raw = data.choices?.[0]?.message?.content;
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { translations?: unknown };
    if (Array.isArray(parsed.translations) && parsed.translations.length === texts.length) {
      return parsed.translations.map((item, i) => (typeof item === 'string' ? item : texts[i]));
    }
    return null;
  } catch {
    return null;
  }
}

async function callGoogleGTX(
  text: string,
  targetGoogleCode: string,
  sourceGoogleCode: string
): Promise<string> {
  const url = new URL('https://translate.googleapis.com/translate_a/single');
  url.searchParams.set('client', 'gtx');
  url.searchParams.set('sl', sourceGoogleCode);
  url.searchParams.set('tl', targetGoogleCode);
  url.searchParams.set('dt', 't');
  url.searchParams.set('q', text);

  const res = await fetch(url.toString(), {
    method: 'GET',
    headers: { 'User-Agent': 'Mozilla/5.0' },
    cache: 'no-store'
  });

  if (!res.ok) {
    throw new Error(`GTX failed with status ${res.status}`);
  }

  const data = (await res.json()) as unknown[];
  const segments = Array.isArray(data[0]) ? data[0] : [];
  return (
    segments
      .map((seg) => (Array.isArray(seg) && typeof seg[0] === 'string' ? seg[0] : ''))
      .join('') || text
  );
}

async function translateSingleWithGoogleGTX(
  text: string,
  targetLang: Locale,
  sourceLang: Locale | 'auto'
): Promise<string> {
  const tl = LOCALE_META[targetLang].googleCode;
  const sl = sourceLang === 'auto' ? 'auto' : LOCALE_META[sourceLang].googleCode;
  const chunks = splitIntoChunks(text, 2800);
  const translatedChunks = await Promise.all(
    chunks.map((chunk) => callGoogleGTX(chunk, tl, sl))
  );
  return translatedChunks.join('');
}

async function translateSingleWithMyMemory(
  text: string,
  targetLang: Locale,
  sourceLang: Locale | 'auto'
): Promise<string> {
  const sl = sourceLang === 'auto' ? 'en' : LOCALE_META[sourceLang].googleCode;
  const tl = LOCALE_META[targetLang].googleCode;
  if (sl === tl) return text;

  const chunks = splitIntoChunks(text, 450);
  const results: string[] = [];
  for (const chunk of chunks) {
    const url = new URL('https://api.mymemory.translated.net/get');
    url.searchParams.set('q', chunk);
    url.searchParams.set('langpair', `${sl}|${tl}`);
    const res = await fetch(url.toString(), { cache: 'no-store' });
    if (!res.ok) {
      results.push(chunk);
      continue;
    }
    const data = (await res.json()) as {
      responseData?: { translatedText?: string };
    };
    results.push(data.responseData?.translatedText || chunk);
  }
  return results.join('');
}

/**
 * Packs multiple short/medium texts into ~2600-char GTX requests using indexed markers
 * so 20+ strings translate in 1-2 HTTP roundtrips instead of 20+ separate requests.
 */
async function translateManyFastWithGTX(
  inputs: string[],
  targetLang: Locale,
  sourceLang: Locale | 'auto'
): Promise<{ results: string[]; usedFallback: boolean }> {
  const tl = LOCALE_META[targetLang].googleCode;
  const sl = sourceLang === 'auto' ? 'auto' : LOCALE_META[sourceLang].googleCode;
  const results = new Array<string>(inputs.length);
  let usedFallback = false;

  // Group into batches <= 2600 chars
  const batches: Array<Array<{ idx: number; text: string }>> = [];
  let currentBatch: Array<{ idx: number; text: string }> = [];
  let currentLen = 0;

  inputs.forEach((text, idx) => {
    if (text.length > 1800) {
      if (currentBatch.length > 0) {
        batches.push(currentBatch);
        currentBatch = [];
        currentLen = 0;
      }
      batches.push([{ idx, text }]);
      return;
    }

    const addedLen = text.length + 16;
    if (currentLen + addedLen > 2600 && currentBatch.length > 0) {
      batches.push(currentBatch);
      currentBatch = [];
      currentLen = 0;
    }
    currentBatch.push({ idx, text });
    currentLen += addedLen;
  });
  if (currentBatch.length > 0) batches.push(currentBatch);

  await Promise.all(
    batches.map(async (batch) => {
      if (batch.length === 1) {
        const item = batch[0];
        try {
          results[item.idx] = await translateSingleWithGoogleGTX(
            item.text,
            targetLang,
            sourceLang
          );
        } catch {
          usedFallback = true;
          results[item.idx] = await translateSingleWithMyMemory(
            item.text,
            targetLang,
            sourceLang
          );
        }
        return;
      }

      const payload = batch
        .map((item, localIdx) => `[[SEG_${localIdx}]]\n${item.text}`)
        .join('\n');

      try {
        const translatedPayload = await callGoogleGTX(payload, tl, sl);
        const markerRegex = /\[\s*\[\s*SEG_(\d+)\s*\]\s*\]\s*\n?/gi;
        const matches = Array.from(translatedPayload.matchAll(markerRegex));

        if (matches.length === batch.length) {
          for (let i = 0; i < matches.length; i++) {
            const localIdx = Number(matches[i][1]);
            const start = matches[i].index! + matches[i][0].length;
            const end = i + 1 < matches.length ? matches[i + 1].index! : translatedPayload.length;
            const segment = translatedPayload.slice(start, end).trim();
            if (batch[localIdx]) {
              results[batch[localIdx].idx] = segment || batch[localIdx].text;
            }
          }
          // Verify all filled
          if (batch.every((item) => typeof results[item.idx] === 'string')) {
            return;
          }
        }
      } catch {
        // Fall through to per-item fallback
      }

      // Per-item fallback only if batch markers were altered
      await Promise.all(
        batch.map(async (item) => {
          try {
            results[item.idx] = await translateSingleWithGoogleGTX(
              item.text,
              targetLang,
              sourceLang
            );
          } catch {
            usedFallback = true;
            results[item.idx] = await translateSingleWithMyMemory(
              item.text,
              targetLang,
              sourceLang
            );
          }
        })
      );
    })
  );

  return { results, usedFallback };
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as TranslateRequestBody;
    if (!Array.isArray(body.texts) || !isSupportedLocale(body.targetLang)) {
      return NextResponse.json(
        { error: 'Invalid request: texts[] and valid targetLang are required' },
        { status: 400 }
      );
    }

    const targetLang: Locale = body.targetLang;
    const sourceLang: Locale | 'auto' = isSupportedLocale(body.sourceLang)
      ? body.sourceLang
      : 'auto';

    const rawTexts = body.texts.map((t) => (typeof t === 'string' ? t : ''));
    if (rawTexts.length === 0) {
      return NextResponse.json({ translations: [], engine: 'noop' });
    }

    const finalResults: string[] = new Array(rawTexts.length);
    const uncachedIndices: number[] = [];
    const maskedInputs: string[] = [];
    const tokenMaps: string[][] = [];

    rawTexts.forEach((text, idx) => {
      if (!text.trim()) {
        finalResults[idx] = text;
        return;
      }
      const cacheKey = `${sourceLang}->${targetLang}:${text}`;
      const cached = getCached(cacheKey);
      if (cached !== undefined) {
        finalResults[idx] = cached;
        return;
      }
      const { masked, tokens } = protectTokens(text);
      uncachedIndices.push(idx);
      maskedInputs.push(masked);
      tokenMaps.push(tokens);
    });

    if (uncachedIndices.length === 0) {
      return NextResponse.json({ translations: finalResults, engine: 'cache' });
    }

    let translatedMasked: string[] | null = null;
    let engine = 'google-gtx-batched';

    const geminiKey = process.env.GEMINI_API_KEY;
    const openAiKey = process.env.OPENAI_API_KEY;

    if (geminiKey && maskedInputs.join('').length <= 24000) {
      translatedMasked = await translateBatchWithGemini(maskedInputs, targetLang, geminiKey);
      if (translatedMasked) engine = 'gemini';
    } else if (openAiKey && maskedInputs.join('').length <= 24000) {
      translatedMasked = await translateBatchWithOpenAI(maskedInputs, targetLang, openAiKey);
      if (translatedMasked) engine = 'openai';
    }

    if (!translatedMasked) {
      const fastRes = await translateManyFastWithGTX(maskedInputs, targetLang, sourceLang);
      translatedMasked = fastRes.results;
      if (fastRes.usedFallback) engine = 'mymemory-fallback';
    }

    uncachedIndices.forEach((origIdx, i) => {
      const restored = restoreTokens(translatedMasked![i] ?? maskedInputs[i], tokenMaps[i]);
      finalResults[origIdx] = restored;
      const cacheKey = `${sourceLang}->${targetLang}:${rawTexts[origIdx]}`;
      setCached(cacheKey, restored);
    });

    return NextResponse.json({ translations: finalResults, engine });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Translation failed' },
      { status: 500 }
    );
  }
}
