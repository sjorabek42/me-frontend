'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useI18n } from '@/components/I18nProvider';
import { useAutoTranslatedTexts } from '@/lib/i18n/useAutoTranslate';
import { resolveMediaUrl } from '@/lib/seo';
import type { Project } from '@/lib/types';

export function ProjectsListClient({ projects }: { projects: Project[] }) {
  const { t } = useI18n();

  const projectStrings = useMemo(() => {
    const arr: string[] = [];
    for (const p of projects) {
      arr.push(p.title || '', p.summary || '', p.category || '');
    }
    return arr;
  }, [projects]);

  const { texts: tr } = useAutoTranslatedTexts(projectStrings);

  function formatStatus(status: Project['status']) {
    if (status === 'completed') return t.projects.statusCompleted;
    if (status === 'in_progress') return t.projects.statusInProgress;
    return t.projects.statusArchived;
  }

  return (
    <div className="space-y-10">
      <header className="space-y-2 border-b border-[var(--border)] pb-6">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {t.projects.title}
        </h1>
        <p className="text-sm text-[var(--text-muted)]">{t.projects.subtitle}</p>
      </header>

      {projects.length === 0 ? (
        <p className="py-12 text-center text-sm text-[var(--text-muted)]">
          {t.projects.noProjects}
        </p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2">
          {projects.map((p, i) => {
            const title = tr[i * 3] || p.title;
            const summary = tr[i * 3 + 1] || p.summary;
            const category = tr[i * 3 + 2] || p.category;
            return (
              <article
                key={p._id}
                className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] transition-colors hover:border-[var(--text)]"
              >
                <Link href={`/projects/${p.slug}`} className="block flex-1">
                  {p.coverImageUrl && (
                    <img
                      src={resolveMediaUrl(p.coverImageUrl)}
                      alt={title}
                      className="h-44 w-full border-b border-[var(--border)] object-cover"
                    />
                  )}
                  <div className="space-y-2 p-5">
                    <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                      <span>{category}</span>
                      <span>{formatStatus(p.status)}</span>
                    </div>
                    <h2 className="text-lg font-semibold group-hover:underline">{title}</h2>
                    <p className="text-sm text-[var(--text-muted)] line-clamp-2">{summary}</p>
                  </div>
                </Link>

                <div className="flex items-center justify-between border-t border-[var(--border)] px-5 py-3 text-xs">
                  <div className="flex flex-wrap gap-1.5">
                    {p.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 text-[var(--text-muted)] border border-[var(--border)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-3 text-[var(--text-muted)]">
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 hover:text-[var(--text)]"
                      >
                        {t.projects.live} <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                    {p.repoUrl && (
                      <a
                        href={p.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 hover:text-[var(--text)]"
                      >
                        {t.projects.code} <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
