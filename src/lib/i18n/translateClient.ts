'use client';

import type { BlogComment, BlogPost, ContentBlock, Project } from '@/lib/types';
import { detectTextLanguage, type Locale } from './types';

const memoryCache = new Map<string, string>();
const inflightRequests = new Map<string, Promise<string>>();
const STORAGE_PREFIX = 'pf_tr_v2_';

function hashText(str: string): string {
  let h = 5381;
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) + h) ^ str.charCodeAt(i);
  }
  return (h >>> 0).toString(36);
}

function makeCacheKey(targetLang: Locale, text: string): string {
  return `${targetLang}:${hashText(text)}:${text.length}`;
}

function getClientCache(targetLang: Locale, text: string): string | undefined {
  const key = makeCacheKey(targetLang, text);
  const mem = memoryCache.get(key);
  if (mem !== undefined) return mem;

  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${key}`);
    if (raw !== null) {
      memoryCache.set(key, raw);
      return raw;
    }
  } catch {
    // Ignore storage errors
  }
  return undefined;
}

function setClientCache(targetLang: Locale, text: string, translated: string): void {
  const key = makeCacheKey(targetLang, text);
  memoryCache.set(key, translated);
  try {
    if (translated.length < 16000) {
      localStorage.setItem(`${STORAGE_PREFIX}${key}`, translated);
    }
  } catch {
    // Ignore quota errors
  }
}

interface PendingItem {
  text: string;
  sourceLang: Locale | 'auto';
  resolve: (val: string) => void;
  reject: (err: unknown) => void;
}

const pendingQueues = new Map<Locale, PendingItem[]>();
const pendingTimers = new Map<Locale, ReturnType<typeof setTimeout>>();

async function flushQueue(targetLang: Locale) {
  pendingTimers.delete(targetLang);
  const items = pendingQueues.get(targetLang);
  pendingQueues.delete(targetLang);
  if (!items || items.length === 0) return;

  const uniqueTexts = Array.from(new Set(items.map((i) => i.text)));
  const BATCH_SIZE = 50;

  try {
    const translatedMap = new Map<string, string>();
    for (let start = 0; start < uniqueTexts.length; start += BATCH_SIZE) {
      const batch = uniqueTexts.slice(start, start + BATCH_SIZE);
      const res = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          texts: batch,
          targetLang,
          sourceLang: 'auto'
        })
      });

      if (!res.ok) {
        throw new Error(`Translation request failed (${res.status})`);
      }

      const data = (await res.json()) as { translations?: string[] };
      const translatedBatch = data.translations || batch;
      batch.forEach((orig, idx) => {
        const tr = translatedBatch[idx] ?? orig;
        setClientCache(targetLang, orig, tr);
        translatedMap.set(orig, tr);
      });
    }

    for (const item of items) {
      item.resolve(translatedMap.get(item.text) ?? item.text);
    }
  } catch (err) {
    for (const item of items) {
      item.reject(err);
    }
  }
}

function enqueueTranslation(
  text: string,
  targetLang: Locale,
  sourceLang: Locale | 'auto'
): Promise<string> {
  const key = makeCacheKey(targetLang, text);
  const existing = inflightRequests.get(key);
  if (existing) return existing;

  const promise = new Promise<string>((resolve, reject) => {
    const queue = pendingQueues.get(targetLang) ?? [];
    queue.push({ text, sourceLang, resolve, reject });
    pendingQueues.set(targetLang, queue);

    if (!pendingTimers.has(targetLang)) {
      const timer = setTimeout(() => {
        void flushQueue(targetLang);
      }, 16);
      pendingTimers.set(targetLang, timer);
    }
  }).finally(() => {
    inflightRequests.delete(key);
  });

  inflightRequests.set(key, promise);
  return promise;
}

export async function translateTexts(
  texts: string[],
  targetLang: Locale,
  sourceLang: Locale | 'auto' = 'auto'
): Promise<string[]> {
  if (texts.length === 0) return [];

  const promises = texts.map((t) => {
    if (!t.trim()) return Promise.resolve(t);
    const detected = sourceLang === 'auto' ? detectTextLanguage(t) : sourceLang;
    if (detected === targetLang) return Promise.resolve(t);

    const cached = getClientCache(targetLang, t);
    if (cached !== undefined) return Promise.resolve(cached);

    return enqueueTranslation(t, targetLang, sourceLang);
  });

  return Promise.all(promises);
}

export async function translateBlogPost(
  post: BlogPost,
  targetLang: Locale
): Promise<BlogPost> {
  const slots: string[] = [];
  const setters: Array<(val: string) => void> = [];

  const nextPost: BlogPost = structuredClone(post);
  const sourceLang = detectTextLanguage(
    [post.title, post.excerpt, post.markdownContent || ''].join(' ')
  );

  const register = (value: string | undefined, assign: (v: string) => void) => {
    if (value && value.trim()) {
      slots.push(value);
      setters.push(assign);
    }
  };

  register(nextPost.title, (v) => {
    nextPost.title = v;
  });
  register(nextPost.excerpt, (v) => {
    nextPost.excerpt = v;
  });
  register(nextPost.category, (v) => {
    nextPost.category = v;
  });

  if (nextPost.toc) {
    for (const item of nextPost.toc) {
      register(item.text, (v) => {
        item.text = v;
      });
    }
  }

  if (nextPost.contentBlocks) {
    for (const block of nextPost.contentBlocks) {
      registerBlockFields(block, register);
    }
  }

  register(nextPost.markdownContent, (v) => {
    nextPost.markdownContent = v;
  });
  register(nextPost.htmlContent, (v) => {
    nextPost.htmlContent = v;
  });

  if (slots.length === 0) return nextPost;

  const translated = await translateTexts(
    slots,
    targetLang,
    sourceLang === 'unknown' ? 'auto' : sourceLang
  );
  translated.forEach((val, idx) => setters[idx](val));

  return nextPost;
}

function registerBlockFields(
  block: ContentBlock,
  register: (value: string | undefined, assign: (v: string) => void) => void
) {
  switch (block.type) {
    case 'heading':
      register(block.text, (v) => {
        block.text = v;
      });
      break;
    case 'paragraph':
      if (block.spans && block.spans.length > 0) {
        for (const span of block.spans) {
          if (!span.code) {
            register(span.text, (v) => {
              span.text = v;
            });
          }
        }
      } else {
        register(block.text, (v) => {
          block.text = v;
        });
      }
      break;
    case 'image':
      register(block.caption, (v) => {
        block.caption = v;
      });
      register(block.alt, (v) => {
        block.alt = v;
      });
      break;
    case 'video':
      register(block.caption, (v) => {
        block.caption = v;
      });
      break;
    case 'link':
      register(block.title, (v) => {
        block.title = v;
      });
      register(block.description, (v) => {
        block.description = v;
      });
      break;
    case 'quote':
      register(block.text, (v) => {
        block.text = v;
      });
      break;
    case 'callout':
      register(block.title, (v) => {
        block.title = v;
      });
      register(block.text, (v) => {
        block.text = v;
      });
      break;
    case 'list':
      for (const item of block.items) {
        register(item.text, (v) => {
          item.text = v;
        });
      }
      break;
    case 'table':
      block.headers.forEach((h, i) => {
        register(h, (v) => {
          block.headers[i] = v;
        });
      });
      block.rows.forEach((row) => {
        row.forEach((cell, cIdx) => {
          register(cell, (v) => {
            row[cIdx] = v;
          });
        });
      });
      break;
    case 'code':
    case 'divider':
      break;
  }
}

export async function translateProject(
  project: Project,
  targetLang: Locale
): Promise<Project> {
  const next: Project = structuredClone(project);
  const slots: string[] = [];
  const setters: Array<(v: string) => void> = [];

  const register = (value: string | undefined, assign: (v: string) => void) => {
    if (value && value.trim()) {
      slots.push(value);
      setters.push(assign);
    }
  };

  register(next.title, (v) => {
    next.title = v;
  });
  register(next.summary, (v) => {
    next.summary = v;
  });
  register(next.description, (v) => {
    next.description = v;
  });
  register(next.category, (v) => {
    next.category = v;
  });

  if (next.highlights) {
    next.highlights.forEach((h, i) => {
      register(h, (v) => {
        next.highlights[i] = v;
      });
    });
  }

  if (next.gallery) {
    next.gallery.forEach((g) => {
      register(g.caption, (v) => {
        g.caption = v;
      });
    });
  }

  if (slots.length === 0) return next;
  const sourceLang = detectTextLanguage([next.title, next.summary, next.description].join(' '));
  const translated = await translateTexts(
    slots,
    targetLang,
    sourceLang === 'unknown' ? 'auto' : sourceLang
  );
  translated.forEach((val, idx) => setters[idx](val));
  return next;
}

export async function translateComments(
  comments: BlogComment[],
  targetLang: Locale
): Promise<BlogComment[]> {
  if (comments.length === 0) return comments;
  const texts = comments.map((c) => c.content);
  const translated = await translateTexts(texts, targetLang, 'auto');
  return comments.map((c, idx) => ({
    ...c,
    content: translated[idx] ?? c.content
  }));
}
