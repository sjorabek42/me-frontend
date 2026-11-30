'use client';

import { useMemo } from 'react';
import { ArrowUpRight, Download, MapPin } from 'lucide-react';
import { useI18n } from '@/components/I18nProvider';
import { LOCALE_META } from '@/lib/i18n/types';
import { useAutoTranslatedTexts } from '@/lib/i18n/useAutoTranslate';
import { resolveMediaUrl } from '@/lib/seo';
import type { ResumeData } from '@/lib/types';

export function ResumeClient({ resume }: { resume: ResumeData }) {
  const { locale, t } = useI18n();
  const { profile, experience, education, certifications, skills, resumePdfUrl } = resume;

  const { strings, indexMap } = useMemo(() => {
    const arr: string[] = [];
    const map: Record<string, number> = {};
    const add = (key: string, val?: string) => {
      if (val && val.trim()) {
        map[key] = arr.length;
        arr.push(val);
      }
    };

    add('headline', profile.headline);
    add('bio', profile.bio);
    add('location', profile.location);

    experience.forEach((exp, i) => {
      add(`exp_${i}_role`, exp.role);
      add(`exp_${i}_summary`, exp.summary);
      exp.highlights?.forEach((h, hi) => add(`exp_${i}_h_${hi}`, h));
    });

    education.forEach((edu, i) => {
      add(`edu_${i}_degree`, edu.degree);
      add(`edu_${i}_field`, edu.fieldOfStudy);
      add(`edu_${i}_desc`, edu.description);
    });

    certifications.forEach((cert, i) => {
      add(`cert_${i}_name`, cert.name);
    });

    return { strings: arr, indexMap: map };
  }, [profile, experience, education, certifications]);

  const { texts: tr } = useAutoTranslatedTexts(strings);
  const getTr = (key: string, fallback: string) => {
    const idx = indexMap[key];
    return idx !== undefined ? tr[idx] || fallback : fallback;
  };

  function formatPeriod(start: string, end?: string | null, current?: boolean) {
    const dateLocale = LOCALE_META[locale].dateLocale;
    const s = new Date(start).toLocaleDateString(dateLocale, {
      month: 'short',
      year: 'numeric'
    });
    if (current || !end) return `${s} — ${t.resume.present}`;
    const e = new Date(end).toLocaleDateString(dateLocale, {
      month: 'short',
      year: 'numeric'
    });
    return `${s} — ${e}`;
  }

  const groupedSkills: Record<string, typeof skills> = {};
  for (const s of skills) {
    const arr = groupedSkills[s.category] ?? [];
    arr.push(s);
    groupedSkills[s.category] = arr;
  }

  return (
    <div className="mx-auto max-w-3xl space-y-12">
      <header className="flex flex-col gap-4 border-b border-[var(--border)] pb-8 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {profile.fullName}
          </h1>
          <p className="text-base text-[var(--text-muted)]">
            {getTr('headline', profile.headline)}
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--text-muted)]">
            {profile.location && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" /> {getTr('location', profile.location)}
              </span>
            )}
            {profile.email && <span>{profile.email}</span>}
          </div>
        </div>

        {resumePdfUrl && (
          <a
            href={resolveMediaUrl(resumePdfUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent-fg)] hover:opacity-90"
          >
            <Download className="h-4 w-4" /> {t.resume.downloadPdf}
          </a>
        )}
      </header>

      {profile.bio && (
        <section className="space-y-2">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            {t.resume.summary}
          </h2>
          <p className="text-sm leading-7 text-[var(--text)]/90 whitespace-pre-wrap">
            {getTr('bio', profile.bio)}
          </p>
        </section>
      )}

      {/* Experience */}
      <section className="space-y-6">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          {t.resume.experience}
        </h2>
        {experience.length === 0 ? (
          <p className="text-sm text-[var(--text-muted)]">{t.resume.noExperience}</p>
        ) : (
          <div className="space-y-8">
            {experience.map((exp, i) => (
              <div
                key={exp._id}
                className="relative border-l border-[var(--border)] pl-5 space-y-2"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <h3 className="font-semibold text-[var(--text)]">
                      {getTr(`exp_${i}_role`, exp.role)}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
                      {exp.companyUrl ? (
                        <a
                          href={exp.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 hover:text-[var(--text)] hover:underline"
                        >
                          {exp.company} <ArrowUpRight className="h-3 w-3" />
                        </a>
                      ) : (
                        <span>{exp.company}</span>
                      )}
                      {exp.location && <span>· {exp.location}</span>}
                    </div>
                  </div>
                  <span className="shrink-0 text-xs text-[var(--text-muted)]">
                    {formatPeriod(exp.startDate, exp.endDate, exp.current)}
                  </span>
                </div>

                {exp.summary && (
                  <p className="text-sm text-[var(--text-muted)]">
                    {getTr(`exp_${i}_summary`, exp.summary)}
                  </p>
                )}

                {exp.highlights?.length > 0 && (
                  <ul className="list-disc space-y-1 pl-4 text-sm text-[var(--text)]/85">
                    {exp.highlights.map((h, hi) => (
                      <li key={hi}>{getTr(`exp_${i}_h_${hi}`, h)}</li>
                    ))}
                  </ul>
                )}

                {exp.technologies?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] text-[var(--text-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Skills */}
      {skills.length > 0 && (
        <section className="space-y-5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            {t.resume.skills}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {Object.entries(groupedSkills).map(([category, items]) => (
              <div
                key={category}
                className="space-y-3 rounded-xl border border-[var(--border)] p-4"
              >
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  {category}
                </h3>
                <div className="space-y-2.5">
                  {items.map((skill) => (
                    <div key={skill._id} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="font-medium">{skill.name}</span>
                        <span className="text-[var(--text-muted)]">
                          {skill.proficiency}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)] border border-[var(--border)]">
                        <div
                          className="h-full bg-[var(--accent)]"
                          style={{ width: `${skill.proficiency}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            {t.resume.education}
          </h2>
          <div className="space-y-4">
            {education.map((edu, i) => (
              <div
                key={edu._id}
                className="flex flex-col justify-between gap-1 rounded-xl border border-[var(--border)] p-4 sm:flex-row sm:items-baseline"
              >
                <div>
                  <h3 className="font-medium">
                    {getTr(`edu_${i}_degree`, edu.degree)}
                    {edu.fieldOfStudy
                      ? ` — ${getTr(`edu_${i}_field`, edu.fieldOfStudy)}`
                      : ''}
                  </h3>
                  <p className="text-sm text-[var(--text-muted)]">{edu.institution}</p>
                  {edu.description && (
                    <p className="mt-1 text-xs text-[var(--text-muted)]">
                      {getTr(`edu_${i}_desc`, edu.description)}
                    </p>
                  )}
                </div>
                <span className="shrink-0 text-xs text-[var(--text-muted)]">
                  {formatPeriod(edu.startDate, edu.endDate, edu.current)}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            {t.resume.certifications}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {certifications.map((cert, i) => (
              <div
                key={cert._id}
                className="rounded-xl border border-[var(--border)] p-4 text-sm"
              >
                <p className="font-medium">{getTr(`cert_${i}_name`, cert.name)}</p>
                <p className="text-xs text-[var(--text-muted)]">{cert.issuer}</p>
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs underline"
                  >
                    {t.resume.verifyCredential} <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
