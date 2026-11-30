'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { ArrowRight, ArrowUpRight, Clock, Eye } from 'lucide-react';
import { useI18n } from '@/components/I18nProvider';
import { NewsletterForm } from '@/components/NewsletterForm';
import { LOCALE_META } from '@/lib/i18n/types';
import { useAutoTranslatedTexts } from '@/lib/i18n/useAutoTranslate';
import { resolveMediaUrl } from '@/lib/seo';
import type { BlogPost, Project, SiteProfile, Skill } from '@/lib/types';

export function HomeClient({
  profile,
  featuredProjects,
  skills,
  latestPosts
}: {
  profile: SiteProfile;
  featuredProjects: Project[];
  skills: Skill[];
  latestPosts: BlogPost[];
}) {
  const { locale, t } = useI18n();

  const dynamicStrings = useMemo(() => {
    const arr: string[] = [
      profile.availabilityLabel || '',
      profile.headline || '',
      profile.shortBio || ''
    ];
    for (const post of latestPosts) {
      arr.push(post.title || '', post.excerpt || '');
    }
    for (const proj of featuredProjects) {
      arr.push(proj.title || '', proj.summary || '', proj.category || '');
    }
    return arr;
  }, [profile, latestPosts, featuredProjects]);

  const { texts: tr } = useAutoTranslatedTexts(dynamicStrings);

  const availLabel = tr[0] || profile.availabilityLabel || t.home.availableDefault;
  const headline = tr[1] || profile.headline;
  const shortBio = tr[2] || profile.shortBio;

  const postOffset = 3;
  const projOffset = postOffset + latestPosts.length * 2;

  const socials = [
    { label: 'GitHub', href: profile.socialLinks?.github },
    { label: 'LinkedIn', href: profile.socialLinks?.linkedin },
    { label: 'Telegram', href: profile.socialLinks?.telegram },
    { label: 'X', href: profile.socialLinks?.twitter },
    { label: 'Website', href: profile.socialLinks?.website }
  ].filter((s) => Boolean(s.href));

  return (
    <div className="space-y-20">
      {/* Minimalist Hero */}
      <section className="space-y-6">
        <div className="flex flex-col-reverse gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-4">
            {profile.availableForHire && (
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--text-muted)]">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>{availLabel}</span>
              </div>
            )}
            <h1 className="text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
              {profile.fullName}
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              {headline}. {shortBio}
            </p>
          </div>

          {profile.avatarUrl && (
            <img
              src={resolveMediaUrl(profile.avatarUrl)}
              alt={profile.fullName}
              className="h-20 w-20 shrink-0 rounded-full border border-[var(--border)] object-cover sm:h-24 sm:w-24"
            />
          )}
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-1 text-sm">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 font-medium text-[var(--accent-fg)] transition-opacity hover:opacity-90"
          >
            {t.home.readBlog} <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-4 py-2 font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface-hover)]"
          >
            {t.home.viewProjects}
          </Link>
          <Link
            href="/resume"
            className="px-2 py-2 text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
          >
            {t.home.resumeCv}
          </Link>
          <Link
            href="/contact"
            className="px-2 py-2 text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
          >
            {t.home.contact}
          </Link>
        </div>

        {socials.length > 0 && (
          <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-[var(--text-muted)]">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--text)]"
              >
                {s.label} <ArrowUpRight className="h-3 w-3" />
              </a>
            ))}
          </div>
        )}
      </section>

      {/* Latest Writing */}
      <section className="space-y-6">
        <div className="flex items-baseline justify-between border-b border-[var(--border)] pb-3">
          <h2 className="text-lg font-semibold tracking-tight">{t.home.latestWriting}</h2>
          <Link
            href="/blog"
            className="text-xs text-[var(--text-muted)] hover:text-[var(--text)]"
          >
            {t.home.allArticles}
          </Link>
        </div>

        {latestPosts.length === 0 ? (
          <p className="text-sm text-[var(--text-muted)]">{t.home.noPosts}</p>
        ) : (
          <div className="divide-y divide-[var(--border)]">
            {latestPosts.map((post, i) => {
              const title = tr[postOffset + i * 2] || post.title;
              const excerpt = tr[postOffset + i * 2 + 1] || post.excerpt;
              return (
                <article key={post._id} className="group py-5 first:pt-2 last:pb-0">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between"
                  >
                    <div className="space-y-1.5">
                      <h3 className="text-base font-medium text-[var(--text)] group-hover:underline">
                        {title}
                      </h3>
                      {excerpt && (
                        <p className="max-w-2xl text-sm text-[var(--text-muted)] line-clamp-2">
                          {excerpt}
                        </p>
                      )}
                    </div>
                    <div className="flex shrink-0 items-center gap-3 text-xs text-[var(--text-muted)]">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {post.readingTimeMinutes}
                        {t.home.minShort}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Eye className="h-3.5 w-3.5" />
                        {post.viewsCount}
                      </span>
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
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Featured Projects */}
      <section className="space-y-6">
        <div className="flex items-baseline justify-between border-b border-[var(--border)] pb-3">
          <h2 className="text-lg font-semibold tracking-tight">{t.home.selectedProjects}</h2>
          <Link
            href="/projects"
            className="text-xs text-[var(--text-muted)] hover:text-[var(--text)]"
          >
            {t.home.allProjects}
          </Link>
        </div>

        {featuredProjects.length === 0 ? (
          <p className="text-sm text-[var(--text-muted)]">{t.home.noProjects}</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {featuredProjects.map((project, i) => {
              const pTitle = tr[projOffset + i * 3] || project.title;
              const pSummary = tr[projOffset + i * 3 + 1] || project.summary;
              const pCategory = tr[projOffset + i * 3 + 2] || project.category;
              return (
                <Link
                  key={project._id}
                  href={`/projects/${project.slug}`}
                  className="group flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--text)]"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-medium text-[var(--text)] group-hover:underline">
                        {pTitle}
                      </h3>
                      <span className="text-xs text-[var(--text-muted)]">
                        {pCategory}
                      </span>
                    </div>
                    <p className="text-sm text-[var(--text-muted)] line-clamp-2">
                      {pSummary}
                    </p>
                  </div>
                  {project.techStack?.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 text-xs text-[var(--text-muted)] border border-[var(--border)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* Core Skills */}
      {skills.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-[var(--border)] pb-3">
            <h2 className="text-lg font-semibold tracking-tight">{t.home.technicalStack}</h2>
            <Link
              href="/resume"
              className="text-xs text-[var(--text-muted)] hover:text-[var(--text)]"
            >
              {t.home.fullResume}
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {skills.slice(0, 18).map((skill) => (
              <span
                key={skill._id}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--text)]"
              >
                {skill.name}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Minimalist Newsletter + Contact Box */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-6 sm:p-8">
        <div className="grid gap-6 sm:grid-cols-2 sm:items-center">
          <div className="space-y-1.5">
            <h2 className="text-base font-semibold">{t.home.stayUpdated}</h2>
            <p className="text-sm text-[var(--text-muted)]">{t.home.stayUpdatedDesc}</p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </div>
  );
}
