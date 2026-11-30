'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Clock, Eye } from 'lucide-react';
import { BlockRenderer } from '@/components/BlockRenderer';
import { BlogInteractions, ViewTracker } from '@/components/BlogInteractions';
import { useI18n } from '@/components/I18nProvider';
import { TranslationBar } from '@/components/TranslationBar';
import { translateBlogPost } from '@/lib/i18n/translateClient';
import { LOCALE_META, detectTextLanguage, type Locale } from '@/lib/i18n/types';
import { resolveMediaUrl } from '@/lib/seo';
import type { BlogComment, BlogPost } from '@/lib/types';

export function BlogPostClient({
  post,
  comments
}: {
  post: BlogPost;
  comments: BlogComment[];
}) {
  const { locale, t, autoTranslate } = useI18n();

  const sourceLang = useMemo(
    () =>
      detectTextLanguage(
        [post.title, post.excerpt, post.markdownContent || ''].join(' ')
      ),
    [post.title, post.excerpt, post.markdownContent]
  );

  const [translatedByLang, setTranslatedByLang] = useState<
    Partial<Record<Locale, BlogPost>>
  >({});
  const [showOriginal, setShowOriginal] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const manualOverrideRef = useRef<boolean>(false);

  const runTranslation = useCallback(
    async (targetLang: Locale) => {
      if (sourceLang === targetLang) {
        setShowOriginal(true);
        return;
      }

      if (translatedByLang[targetLang]) {
        setShowOriginal(false);
        setError(null);
        return;
      }

      setIsTranslating(true);
      setError(null);
      try {
        const translated = await translateBlogPost(post, targetLang);
        setTranslatedByLang((prev) => ({ ...prev, [targetLang]: translated }));
        setShowOriginal(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : t.translation.translationError);
      } finally {
        setIsTranslating(false);
      }
    },
    [post, sourceLang, translatedByLang, t.translation.translationError]
  );

  // Reset manual override when user switches site language
  useEffect(() => {
    manualOverrideRef.current = false;
  }, [locale]);

  // Auto-translate when enabled and post language differs from active locale
  useEffect(() => {
    if (!autoTranslate) return;
    if (manualOverrideRef.current) return;
    if (sourceLang === locale) {
      setShowOriginal(false);
      return;
    }
    void runTranslation(locale);
  }, [autoTranslate, locale, sourceLang, runTranslation]);

  const activeTranslated = !showOriginal ? translatedByLang[locale] : undefined;
  const displayPost = activeTranslated || post;
  const isTranslated = Boolean(activeTranslated);

  return (
    <article className="mx-auto max-w-3xl">
      <ViewTracker
        targetType="post"
        postId={post._id}
        targetSlug={post.slug}
        path={`/blog/${post.slug}`}
      />

      <div className="mb-6 flex flex-col gap-3">
        <Link
          href="/blog"
          className="inline-flex w-fit items-center gap-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> {t.blog.backToBlog}
        </Link>

        <TranslationBar
          sourceLang={sourceLang}
          isTranslated={isTranslated}
          isTranslating={isTranslating}
          error={error}
          onTranslate={() => {
            manualOverrideRef.current = false;
            void runTranslation(locale);
          }}
          onShowOriginal={() => {
            manualOverrideRef.current = true;
            setShowOriginal(true);
          }}
        />
      </div>

      <header className="space-y-4 border-b border-[var(--border)] pb-8">
        <div className="flex flex-wrap items-center gap-2.5 text-xs text-[var(--text-muted)]">
          <Link
            href={`/blog?category=${encodeURIComponent(post.category)}`}
            className="font-medium text-[var(--text)] hover:underline"
          >
            {displayPost.category}
          </Link>
          <span>·</span>
          <time dateTime={post.publishedAt || post.createdAt}>
            {new Date(post.publishedAt || post.createdAt).toLocaleDateString(
              LOCALE_META[locale].dateLocale,
              {
                month: 'long',
                day: 'numeric',
                year: 'numeric'
              }
            )}
          </time>
          <span>·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {post.readingTimeMinutes} {t.blog.minRead}
          </span>
          <span>·</span>
          <span className="inline-flex items-center gap-1">
            <Eye className="h-3.5 w-3.5" /> {post.viewsCount} {t.blog.views}
          </span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl sm:leading-tight">
          {displayPost.title}
        </h1>

        {displayPost.excerpt && (
          <p className="text-base text-[var(--text-muted)] leading-relaxed">
            {displayPost.excerpt}
          </p>
        )}

        {post.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {post.tags.map((tag) => (
              <Link
                key={tag}
                href={`/blog?tag=${encodeURIComponent(tag)}`}
                className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-xs text-[var(--text-muted)] hover:text-[var(--text)]"
              >
                #{tag}
              </Link>
            ))}
          </div>
        )}
      </header>

      {post.coverImageUrl && (
        <div className="my-8 overflow-hidden rounded-xl border border-[var(--border)]">
          <img
            src={resolveMediaUrl(post.coverImageUrl)}
            alt={displayPost.title}
            className="max-h-[460px] w-full object-cover"
          />
        </div>
      )}

      {displayPost.toc && displayPost.toc.length > 1 && (
        <nav
          aria-label="Table of Contents"
          className="my-8 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4"
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            {t.blog.contents}
          </p>
          <ul className="space-y-1 text-sm">
            {displayPost.toc.map((item) => (
              <li
                key={item.id}
                style={{ paddingLeft: `${Math.max(0, item.level - 2) * 14}px` }}
              >
                <a
                  href={`#${item.id}`}
                  className="text-[var(--text-muted)] hover:text-[var(--text)] hover:underline"
                >
                  {item.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="mt-8">
        <BlockRenderer
          blocks={displayPost.contentBlocks}
          markdownContent={displayPost.markdownContent}
          htmlContent={displayPost.htmlContent}
        />
      </div>

      <BlogInteractions
        slug={post.slug}
        initialLikes={post.likesCount}
        allowComments={post.allowComments}
        initialComments={comments}
        translateCommentsEnabled={isTranslated || (autoTranslate && sourceLang !== locale)}
      />
    </article>
  );
}
