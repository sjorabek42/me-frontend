'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { ViewTracker } from '@/components/BlogInteractions';
import { useI18n } from '@/components/I18nProvider';
import { TranslationBar } from '@/components/TranslationBar';
import { translateProject } from '@/lib/i18n/translateClient';
import { detectTextLanguage, type Locale } from '@/lib/i18n/types';
import { resolveMediaUrl } from '@/lib/seo';
import type { Project } from '@/lib/types';

export function ProjectDetailClient({ project }: { project: Project }) {
  const { locale, t, autoTranslate } = useI18n();

  const sourceLang = useMemo(
    () =>
      detectTextLanguage(
        [project.title, project.summary, project.description].join(' ')
      ),
    [project.title, project.summary, project.description]
  );

  const [translatedByLang, setTranslatedByLang] = useState<
    Partial<Record<Locale, Project>>
  >({});
  const [showOriginal, setShowOriginal] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const manualOverrideRef = useRef(false);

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
        const translated = await translateProject(project, targetLang);
        setTranslatedByLang((prev) => ({ ...prev, [targetLang]: translated }));
        setShowOriginal(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : t.translation.translationError);
      } finally {
        setIsTranslating(false);
      }
    },
    [project, sourceLang, translatedByLang, t.translation.translationError]
  );

  useEffect(() => {
    manualOverrideRef.current = false;
  }, [locale]);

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
  const displayProject = activeTranslated || project;
  const isTranslated = Boolean(activeTranslated);
  const metricsEntries = Object.entries(displayProject.metrics || {});

  function formatStatus(status: Project['status']) {
    if (status === 'completed') return t.projects.statusCompleted;
    if (status === 'in_progress') return t.projects.statusInProgress;
    return t.projects.statusArchived;
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <ViewTracker
        targetType="project"
        targetSlug={project.slug}
        path={`/projects/${project.slug}`}
      />

      <div className="flex flex-col gap-3">
        <Link
          href="/projects"
          className="inline-flex w-fit items-center gap-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> {t.projects.allProjects}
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

      <header className="space-y-4 border-b border-[var(--border)] pb-6">
        <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
          <span>{displayProject.category}</span>
          <span>·</span>
          <span>{formatStatus(project.status)}</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          {displayProject.title}
        </h1>
        <p className="text-base text-[var(--text-muted)]">{displayProject.summary}</p>

        <div className="flex flex-wrap gap-3 pt-1 text-sm">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 font-medium text-[var(--accent-fg)] hover:opacity-90"
            >
              {t.projects.liveDemo} <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-4 py-2 font-medium hover:bg-[var(--surface-hover)]"
            >
              {t.projects.sourceCode} <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
      </header>

      {project.coverImageUrl && (
        <img
          src={resolveMediaUrl(project.coverImageUrl)}
          alt={displayProject.title}
          className="w-full rounded-xl border border-[var(--border)] object-cover"
        />
      )}

      {metricsEntries.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {metricsEntries.map(([k, v]) => (
            <div
              key={k}
              className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4"
            >
              <p className="text-xs text-[var(--text-muted)]">{k}</p>
              <p className="mt-1 text-lg font-semibold">{v}</p>
            </div>
          ))}
        </div>
      )}

      {displayProject.highlights?.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-base font-semibold">{t.projects.keyHighlights}</h2>
          <ul className="space-y-2 text-sm text-[var(--text-muted)]">
            {displayProject.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {displayProject.description && (
        <section className="space-y-3">
          <h2 className="text-base font-semibold">{t.projects.overview}</h2>
          <div className="whitespace-pre-wrap text-sm leading-7 text-[var(--text)]/90 sm:text-base">
            {displayProject.description}
          </div>
        </section>
      )}

      {project.techStack?.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-base font-semibold">{t.projects.techStack}</h2>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1 text-xs font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      )}

      {displayProject.gallery?.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-base font-semibold">{t.projects.gallery}</h2>
          <div className="space-y-4">
            {displayProject.gallery.map((item, idx) => (
              <figure key={idx} className="space-y-1.5">
                {item.type === 'video' ? (
                  <video
                    src={resolveMediaUrl(item.url)}
                    controls
                    preload="metadata"
                    className="w-full rounded-xl border border-[var(--border)] bg-black"
                  />
                ) : (
                  <img
                    src={resolveMediaUrl(item.url)}
                    alt={item.caption || `${displayProject.title} screenshot ${idx + 1}`}
                    className="w-full rounded-xl border border-[var(--border)] object-cover"
                  />
                )}
                {item.caption && (
                  <figcaption className="text-center text-xs text-[var(--text-muted)]">
                    {item.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
