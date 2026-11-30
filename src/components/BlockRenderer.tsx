'use client';

import { useState } from 'react';
import { Check, Copy, ExternalLink, Info, AlertTriangle, Lightbulb, ShieldAlert } from 'lucide-react';
import { useI18n } from '@/components/I18nProvider';
import { resolveMediaUrl } from '@/lib/seo';
import type { ContentBlock, TextSpan } from '@/lib/types';

function toEmbedUrl(url: string, provider?: string): string | null {
  if (provider === 'youtube' || /youtube\.com|youtu\.be/.test(url)) {
    const match =
      /(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{6,})/.exec(url);
    if (match?.[1]) return `https://www.youtube.com/embed/${match[1]}`;
  }
  if (provider === 'vimeo' || /vimeo\.com/.test(url)) {
    const match = /vimeo\.com\/(?:video\/)?(\d+)/.exec(url);
    if (match?.[1]) return `https://player.vimeo.com/video/${match[1]}`;
  }
  return null;
}

function renderSpans(spans?: TextSpan[]) {
  if (!spans || spans.length === 0) return null;
  return spans.map((span, idx) => {
    let node: React.ReactNode = span.text;
    if (span.code) {
      node = (
        <code className="rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[0.875em] border border-[var(--border)]">
          {node}
        </code>
      );
    }
    if (span.bold) node = <strong className="font-semibold text-[var(--text)]">{node}</strong>;
    if (span.italic) node = <em>{node}</em>;
    if (span.underline) node = <u>{node}</u>;
    if (span.strike) node = <s>{node}</s>;
    if (span.href) {
      node = (
        <a
          href={span.href}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-[var(--border)] underline-offset-4 hover:decoration-[var(--text)]"
        >
          {node}
        </a>
      );
    }
    return <span key={idx}>{node}</span>;
  });
}

function CodeBlock({
  code,
  language,
  filename
}: {
  code: string;
  language?: string;
  filename?: string;
}) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);

  async function copyCode() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-[var(--border)] bg-zinc-950 text-zinc-100">
      <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2 text-xs text-zinc-400">
        <span className="font-mono">{filename || language || 'code'}</span>
        <button
          type="button"
          onClick={copyCode}
          className="inline-flex items-center gap-1 rounded px-2 py-0.5 hover:bg-zinc-800 hover:text-zinc-100"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? t.blockRenderer.copied : t.blockRenderer.copy}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed sm:text-sm">
        <code>{code}</code>
      </pre>
    </div>
  );
}

const CALLOUT_STYLES = {
  info: {
    border: 'border-sky-500/30 bg-sky-500/5',
    Icon: Info
  },
  tip: {
    border: 'border-emerald-500/30 bg-emerald-500/5',
    Icon: Lightbulb
  },
  warning: {
    border: 'border-amber-500/30 bg-amber-500/5',
    Icon: AlertTriangle
  },
  danger: {
    border: 'border-red-500/30 bg-red-500/5',
    Icon: ShieldAlert
  }
} as const;

export function BlockRenderer({
  blocks,
  markdownContent,
  htmlContent
}: {
  blocks?: ContentBlock[];
  markdownContent?: string;
  htmlContent?: string;
}) {
  if (blocks && blocks.length > 0) {
    return (
      <div className="space-y-5 text-[15px] leading-7 text-[var(--text)] sm:text-base sm:leading-8">
        {blocks.map((block) => {
          switch (block.type) {
            case 'heading': {
              const Tag = `h${block.level}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
              const sizeMap: Record<number, string> = {
                1: 'mt-10 text-2xl font-bold tracking-tight sm:text-3xl',
                2: 'mt-9 text-xl font-semibold tracking-tight sm:text-2xl',
                3: 'mt-7 text-lg font-semibold tracking-tight',
                4: 'mt-6 text-base font-semibold',
                5: 'mt-5 text-sm font-semibold',
                6: 'mt-4 text-sm font-medium text-[var(--text-muted)]'
              };
              return (
                <Tag id={block.id} key={block.id} className={`${sizeMap[block.level]} scroll-mt-24`}>
                  {block.text}
                </Tag>
              );
            }

            case 'paragraph':
              return (
                <p key={block.id} className="text-[var(--text)]/90 whitespace-pre-wrap">
                  {block.spans && block.spans.length > 0
                    ? renderSpans(block.spans)
                    : block.text}
                </p>
              );

            case 'image':
              return (
                <figure key={block.id} className="my-7 space-y-2">
                  <img
                    src={resolveMediaUrl(block.url)}
                    alt={block.alt || block.caption || 'Blog image'}
                    loading="lazy"
                    className="w-full rounded-xl border border-[var(--border)] object-cover"
                  />
                  {block.caption && (
                    <figcaption className="text-center text-xs text-[var(--text-muted)]">
                      {block.caption}
                    </figcaption>
                  )}
                </figure>
              );

            case 'video': {
              const embed = toEmbedUrl(block.url, block.provider);
              return (
                <figure key={block.id} className="my-7 space-y-2">
                  {embed ? (
                    <div className="aspect-video w-full overflow-hidden rounded-xl border border-[var(--border)]">
                      <iframe
                        src={embed}
                        title={block.caption || 'Embedded video'}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full"
                      />
                    </div>
                  ) : (
                    <video
                      src={resolveMediaUrl(block.url)}
                      poster={block.posterUrl ? resolveMediaUrl(block.posterUrl) : undefined}
                      controls
                      preload="metadata"
                      className="w-full rounded-xl border border-[var(--border)] bg-black"
                    />
                  )}
                  {block.caption && (
                    <figcaption className="text-center text-xs text-[var(--text-muted)]">
                      {block.caption}
                    </figcaption>
                  )}
                </figure>
              );
            }

            case 'link':
              return (
                <a
                  key={block.id}
                  href={block.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="my-5 flex items-center justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 transition-colors hover:border-[var(--text)]"
                >
                  <div className="min-w-0 space-y-1">
                    <p className="truncate text-sm font-medium text-[var(--text)]">
                      {block.title || block.url}
                    </p>
                    {block.description && (
                      <p className="line-clamp-2 text-xs text-[var(--text-muted)]">
                        {block.description}
                      </p>
                    )}
                    <p className="truncate font-mono text-[11px] text-[var(--text-muted)]">
                      {block.url}
                    </p>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                </a>
              );

            case 'code':
              return (
                <CodeBlock
                  key={block.id}
                  code={block.code}
                  language={block.language}
                  filename={block.filename}
                />
              );

            case 'quote':
              return (
                <blockquote
                  key={block.id}
                  className="my-6 border-l-2 border-[var(--text)] pl-4 italic text-[var(--text-muted)]"
                >
                  <p>“{block.text}”</p>
                  {block.author && (
                    <footer className="mt-1 text-xs not-italic font-medium text-[var(--text)]">
                      — {block.author}
                    </footer>
                  )}
                </blockquote>
              );

            case 'callout': {
              const style = CALLOUT_STYLES[block.variant || 'info'];
              const Icon = style.Icon;
              return (
                <div
                  key={block.id}
                  className={`my-6 flex gap-3 rounded-xl border p-4 text-sm ${style.border}`}
                >
                  <Icon className="mt-0.5 h-4 w-4 shrink-0" />
                  <div className="space-y-1">
                    {block.title && <p className="font-semibold">{block.title}</p>}
                    <p className="text-[var(--text-muted)] whitespace-pre-wrap">{block.text}</p>
                  </div>
                </div>
              );
            }

            case 'list': {
              if (block.style === 'ordered') {
                return (
                  <ol key={block.id} className="my-4 list-decimal space-y-1.5 pl-6">
                    {block.items.map((item, i) => (
                      <li key={i}>{item.text}</li>
                    ))}
                  </ol>
                );
              }
              if (block.style === 'checklist') {
                return (
                  <ul key={block.id} className="my-4 space-y-2 pl-1">
                    {block.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <input
                          type="checkbox"
                          checked={Boolean(item.checked)}
                          readOnly
                          className="mt-1.5 h-4 w-4 rounded border-[var(--border)]"
                        />
                        <span className={item.checked ? 'line-through text-[var(--text-muted)]' : ''}>
                          {item.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <ul key={block.id} className="my-4 list-disc space-y-1.5 pl-6">
                  {block.items.map((item, i) => (
                    <li key={i}>{item.text}</li>
                  ))}
                </ul>
              );
            }

            case 'divider':
              return <hr key={block.id} className="my-8 border-[var(--border)]" />;

            case 'table':
              return (
                <div
                  key={block.id}
                  className="my-6 overflow-x-auto rounded-xl border border-[var(--border)]"
                >
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-[var(--border)] bg-[var(--bg-subtle)] text-xs uppercase text-[var(--text-muted)]">
                      <tr>
                        {block.headers.map((h, i) => (
                          <th key={i} className="px-4 py-2.5 font-medium">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border)]">
                      {block.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="px-4 py-2.5">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
          }
        })}
      </div>
    );
  }

  if (htmlContent) {
    return (
      <div
        className="space-y-4 text-[15px] leading-7 sm:text-base sm:leading-8 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-semibold [&_a]:underline [&_img]:rounded-xl [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:bg-zinc-950 [&_pre]:p-4 [&_pre]:text-zinc-100"
        dangerouslySetInnerHTML={{ __html: htmlContent }}
      />
    );
  }

  if (markdownContent) {
    return (
      <div className="whitespace-pre-wrap text-[15px] leading-7 sm:text-base sm:leading-8">
        {markdownContent}
      </div>
    );
  }

  return null;
}
