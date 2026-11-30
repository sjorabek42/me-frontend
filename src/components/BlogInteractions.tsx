'use client';

import { useEffect, useMemo, useState } from 'react';
import { Heart, MessageSquare, Share2 } from 'lucide-react';
import { useI18n } from '@/components/I18nProvider';
import { apiRequest } from '@/lib/api';
import { LOCALE_META } from '@/lib/i18n/types';
import { useAutoTranslatedTexts } from '@/lib/i18n/useAutoTranslate';
import type { BlogComment } from '@/lib/types';

export function ViewTracker({
  targetType,
  postId,
  targetSlug,
  path
}: {
  targetType: 'post' | 'project' | 'page';
  postId?: string;
  targetSlug?: string;
  path: string;
}) {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    void apiRequest('/api/v1/analytics/track', {
      method: 'POST',
      body: JSON.stringify({
        targetType,
        postId,
        targetSlug,
        path,
        referrer: document.referrer || undefined,
        utmSource: params.get('utm_source') || undefined,
        utmMedium: params.get('utm_medium') || undefined,
        utmCampaign: params.get('utm_campaign') || undefined
      })
    }).catch(() => undefined);
  }, [targetType, postId, targetSlug, path]);

  return null;
}

export function BlogInteractions({
  slug,
  initialLikes,
  allowComments,
  initialComments,
  translateCommentsEnabled
}: {
  slug: string;
  initialLikes: number;
  allowComments: boolean;
  initialComments: BlogComment[];
  translateCommentsEnabled?: boolean;
}) {
  const { locale, t } = useI18n();
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);
  const [copied, setCopied] = useState(false);

  const [authorName, setAuthorName] = useState('');
  const [authorEmail, setAuthorEmail] = useState('');
  const [content, setContent] = useState('');
  const [commentStatus, setCommentStatus] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);

  const commentContents = useMemo(
    () => initialComments.map((c) => c.content),
    [initialComments]
  );
  const { texts: translatedCommentTexts } = useAutoTranslatedTexts(commentContents, {
    enabled: translateCommentsEnabled
  });

  async function handleLike() {
    if (liked) return;
    setLiked(true);
    setLikes((c) => c + 1);
    try {
      const res = await apiRequest<{ data: { likesCount: number } }>(
        `/api/v1/blog/posts/${encodeURIComponent(slug)}/like`,
        { method: 'POST' }
      );
      setLikes(res.data.likesCount);
    } catch {
      setLiked(false);
      setLikes((c) => Math.max(0, c - 1));
    }
  }

  async function handleShare() {
    const url = window.location.href;
    if (navigator.share) {
      await navigator.share({ title: document.title, url }).catch(() => undefined);
    } else {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  }

  async function submitComment(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setCommentStatus('');
    try {
      await apiRequest(`/api/v1/blog/posts/${encodeURIComponent(slug)}/comments`, {
        method: 'POST',
        body: JSON.stringify({
          authorName,
          authorEmail: authorEmail || undefined,
          content
        })
      });
      setAuthorName('');
      setAuthorEmail('');
      setContent('');
      setCommentStatus(t.blogInteractions.commentSuccess);
    } catch (err) {
      setCommentStatus(
        err instanceof Error ? err.message : t.blogInteractions.commentError
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mt-12 space-y-10 border-t border-[var(--border)] pt-8">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={handleLike}
          disabled={liked}
          className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm transition-colors ${
            liked
              ? 'border-rose-500/40 bg-rose-500/10 text-rose-500'
              : 'border-[var(--border)] hover:bg-[var(--surface-hover)]'
          }`}
        >
          <Heart className={`h-4 w-4 ${liked ? 'fill-current' : ''}`} />
          <span>
            {likes} {t.blogInteractions.likes}
          </span>
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-4 py-2 text-sm hover:bg-[var(--surface-hover)]"
        >
          <Share2 className="h-4 w-4" />
          <span>{copied ? t.blogInteractions.linkCopied : t.blogInteractions.share}</span>
        </button>
      </div>

      {allowComments && (
        <section className="space-y-6">
          <h2 className="flex items-center gap-2 text-base font-semibold">
            <MessageSquare className="h-4 w-4" />
            {t.blogInteractions.comments} ({initialComments.length})
          </h2>

          {initialComments.length > 0 && (
            <div className="space-y-4">
              {initialComments.map((c, idx) => (
                <div
                  key={c._id}
                  className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4"
                >
                  <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                    <span className="font-medium text-[var(--text)]">{c.authorName}</span>
                    <time dateTime={c.createdAt}>
                      {new Date(c.createdAt).toLocaleDateString(
                        LOCALE_META[locale].dateLocale
                      )}
                    </time>
                  </div>
                  <p className="mt-2 text-sm text-[var(--text)]/90 whitespace-pre-wrap">
                    {translatedCommentTexts[idx] || c.content}
                  </p>
                </div>
              ))}
            </div>
          )}

          <form
            onSubmit={submitComment}
            className="space-y-3 rounded-xl border border-[var(--border)] p-4 sm:p-5"
          >
            <p className="text-sm font-medium">{t.blogInteractions.leaveComment}</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                minLength={2}
                placeholder={t.blogInteractions.yourName}
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm outline-none focus:border-[var(--text)]"
              />
              <input
                type="email"
                placeholder={t.blogInteractions.emailOptional}
                value={authorEmail}
                onChange={(e) => setAuthorEmail(e.target.value)}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm outline-none focus:border-[var(--text)]"
              />
            </div>
            <textarea
              required
              minLength={2}
              rows={3}
              placeholder={t.blogInteractions.writeThoughts}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm outline-none focus:border-[var(--text)]"
            />
            <div className="flex items-center justify-between gap-4">
              <button
                type="submit"
                disabled={submitting}
                className="rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent-fg)] hover:opacity-90 disabled:opacity-50"
              >
                {submitting
                  ? t.blogInteractions.submitting
                  : t.blogInteractions.postComment}
              </button>
              {commentStatus && (
                <p className="text-xs text-[var(--text-muted)]">{commentStatus}</p>
              )}
            </div>
          </form>
        </section>
      )}
    </div>
  );
}
