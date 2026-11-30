'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { Clock, Eye, Search } from 'lucide-react';
import { useI18n } from '@/components/I18nProvider';
import { LOCALE_META } from '@/lib/i18n/types';
import { useAutoTranslatedTexts } from '@/lib/i18n/useAutoTranslate';
import type { BlogPost, PaginationMeta } from '@/lib/types';

export function BlogListClient({
  items,
  meta,
  blogMeta,
  activeCategory,
  activeTag,
  activeSearch
}: {
  items: BlogPost[];
  meta: PaginationMeta;
  blogMeta: {
    categories: Array<{ name: string; count: number }>;
    tags: Array<{ name: string; count: number }>;
  };
  activeCategory?: string;
  activeTag?: string;
  activeSearch?: string;
}) {
  const { locale, t } = useI18n();

  const postStrings = useMemo(() => {
    const arr: string[] = [];
    for (const p of items) {
      arr.push(p.title || '', p.excerpt || '', p.category || '');
    }
    return arr;
  }, [items]);

  const { texts: tr } = useAutoTranslatedTexts(postStrings);

  return (
    <div className="space-y-10">
      <header className="space-y-3 border-b border-[var(--border)] pb-6">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{t.blog.title}</h1>
        <p className="text-sm text-[var(--text-muted)]">{t.blog.subtitle}</p>

        <form action="/blog" method="get" className="pt-2">
          <div className="relative max-w-md">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[var(--text-muted)]" />
            <input
              type="search"
              name="search"
              defaultValue={activeSearch || ''}
              placeholder={t.blog.searchPlaceholder}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] py-2 pl-9 pr-3 text-sm outline-none focus:border-[var(--text)]"
            />
          </div>
        </form>

        {(blogMeta.categories.length > 0 || blogMeta.tags.length > 0) && (
          <div className="flex flex-wrap items-center gap-2 pt-2 text-xs">
            <Link
              href="/blog"
              className={`rounded-full border px-3 py-1 transition-colors ${
                !activeCategory && !activeTag
                  ? 'border-[var(--text)] bg-[var(--accent)] text-[var(--accent-fg)]'
                  : 'border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              {t.blog.all}
            </Link>
            {blogMeta.categories.map((cat) => (
              <Link
                key={cat.name}
                href={`/blog?category=${encodeURIComponent(cat.name)}`}
                className={`rounded-full border px-3 py-1 transition-colors ${
                  activeCategory === cat.name
                    ? 'border-[var(--text)] bg-[var(--accent)] text-[var(--accent-fg)]'
                    : 'border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                {cat.name} ({cat.count})
              </Link>
            ))}
            {blogMeta.tags.slice(0, 8).map((tag) => (
              <Link
                key={tag.name}
                href={`/blog?tag=${encodeURIComponent(tag.name)}`}
                className={`rounded-full border px-2.5 py-1 transition-colors ${
                  activeTag === tag.name
                    ? 'border-[var(--text)] bg-[var(--accent)] text-[var(--accent-fg)]'
                    : 'border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                #{tag.name}
              </Link>
            ))}
          </div>
        )}
      </header>

      {items.length === 0 ? (
        <p className="py-12 text-center text-sm text-[var(--text-muted)]">
          {t.blog.noPosts}
        </p>
      ) : (
        <div className="divide-y divide-[var(--border)]">
          {items.map((post, i) => {
            const title = tr[i * 3] || post.title;
            const excerpt = tr[i * 3 + 1] || post.excerpt;
            const category = tr[i * 3 + 2] || post.category;
            return (
              <article key={post._id} className="group py-6 first:pt-0">
                <Link href={`/blog/${post.slug}`} className="block space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                    <span className="font-medium text-[var(--text)]">{category}</span>
                    <span>·</span>
                    <time dateTime={post.publishedAt || post.createdAt}>
                      {new Date(post.publishedAt || post.createdAt).toLocaleDateString(
                        LOCALE_META[locale].dateLocale,
                        {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        }
                      )}
                    </time>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {post.readingTimeMinutes}{' '}
                      {t.blog.minRead}
                    </span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Eye className="h-3 w-3" /> {post.viewsCount}
                    </span>
                  </div>

                  <h2 className="text-lg font-semibold text-[var(--text)] group-hover:underline sm:text-xl">
                    {title}
                  </h2>

                  {excerpt && (
                    <p className="max-w-3xl text-sm text-[var(--text-muted)] line-clamp-2">
                      {excerpt}
                    </p>
                  )}

                  {post.tags?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] text-[var(--text-muted)]"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </Link>
              </article>
            );
          })}
        </div>
      )}

      {meta.totalPages > 1 && (
        <nav className="flex items-center justify-between border-t border-[var(--border)] pt-6 text-sm">
          {meta.hasPrev ? (
            <Link
              href={`/blog?page=${meta.page - 1}`}
              className="rounded-lg border border-[var(--border)] px-3.5 py-1.5 hover:bg-[var(--surface-hover)]"
            >
              {t.blog.previous}
            </Link>
          ) : (
            <span />
          )}
          <span className="text-xs text-[var(--text-muted)]">
            {t.blog.pageOf
              .replace('{page}', String(meta.page))
              .replace('{total}', String(meta.totalPages))}
          </span>
          {meta.hasNext ? (
            <Link
              href={`/blog?page=${meta.page + 1}`}
              className="rounded-lg border border-[var(--border)] px-3.5 py-1.5 hover:bg-[var(--surface-hover)]"
            >
              {t.blog.next}
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </div>
  );
}
