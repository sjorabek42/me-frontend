'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { BarChart3, Eye, Heart, Mail, Users, X } from 'lucide-react';
import { apiRequest } from '@/lib/api';
import type { AnalyticsOverview, PostAnalyticsDetail } from '@/lib/types';

export default function AdminAnalyticsPage() {
  const [days, setDays] = useState(30);
  const [data, setData] = useState<AnalyticsOverview | null>(null);
  const [postDetail, setPostDetail] = useState<PostAnalyticsDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    apiRequest<{ data: AnalyticsOverview }>(
      `/api/v1/admin/analytics/overview?days=${days}`,
      { auth: true }
    )
      .then((res) => setData(res.data))
      .finally(() => setLoading(false));
  }, [days]);

  async function inspectPost(postId: string) {
    const res = await apiRequest<{ data: PostAnalyticsDetail }>(
      `/api/v1/admin/analytics/posts/${postId}?days=${days}`,
      { auth: true }
    );
    setPostDetail(res.data);
  }

  if (loading && !data) {
    return <p className="text-sm text-[var(--text-muted)]">Loading analytics...</p>;
  }

  if (!data) return null;

  const maxViews = Math.max(1, ...data.dailyTrend.map((d) => d.views));

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold">Analytics Overview</h1>
          <p className="text-xs text-[var(--text-muted)]">
            Visitor counts, unique readers, devices, referrers, and post performance.
          </p>
        </div>

        <div className="flex gap-1.5">
          {[7, 30, 90].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDays(d)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                days === d
                  ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                  : 'border border-[var(--border)] text-[var(--text-muted)]'
              }`}
            >
              {d}d
            </button>
          ))}
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        <div className="rounded-xl border border-[var(--border)] p-4">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>Total Views</span>
            <Eye className="h-3.5 w-3.5" />
          </div>
          <p className="mt-2 text-2xl font-semibold">{data.summary.totalBlogViews}</p>
          <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
            {data.summary.periodViews} in last {days}d
          </p>
        </div>

        <div className="rounded-xl border border-[var(--border)] p-4">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>Unique Visitors</span>
            <Users className="h-3.5 w-3.5" />
          </div>
          <p className="mt-2 text-2xl font-semibold">{data.summary.periodUniqueVisitors}</p>
          <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
            {data.summary.totalUniqueBlogViews} post-unique
          </p>
        </div>

        <div className="rounded-xl border border-[var(--border)] p-4">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>Published Posts</span>
            <BarChart3 className="h-3.5 w-3.5" />
          </div>
          <p className="mt-2 text-2xl font-semibold">{data.summary.publishedPosts}</p>
          <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
            of {data.summary.totalPosts} total
          </p>
        </div>

        <div className="rounded-xl border border-[var(--border)] p-4">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>Total Likes</span>
            <Heart className="h-3.5 w-3.5" />
          </div>
          <p className="mt-2 text-2xl font-semibold">{data.summary.totalLikes}</p>
        </div>

        <div className="rounded-xl border border-[var(--border)] p-4">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>Inbox / Subs</span>
            <Mail className="h-3.5 w-3.5" />
          </div>
          <p className="mt-2 text-2xl font-semibold">{data.summary.unreadContacts}</p>
          <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
            unread · {data.summary.activeSubscribers} subscribers
          </p>
        </div>
      </div>

      {/* Daily Trend Bar Chart */}
      <section className="rounded-xl border border-[var(--border)] p-5 space-y-4">
        <h2 className="text-sm font-semibold">Daily Views Trend</h2>
        {data.dailyTrend.length === 0 ? (
          <p className="text-xs text-[var(--text-muted)]">No view events recorded in this period yet.</p>
        ) : (
          <div className="flex h-36 items-end gap-1.5 overflow-x-auto pt-4">
            {data.dailyTrend.map((point) => (
              <div
                key={point.date}
                title={`${point.date}: ${point.views} views (${point.uniqueVisitors} unique)`}
                className="group flex min-w-[14px] flex-1 flex-col items-center gap-1"
              >
                <div className="relative flex w-full flex-col justify-end h-28">
                  <div
                    className="w-full rounded-t bg-[var(--accent)] opacity-80 transition-opacity group-hover:opacity-100"
                    style={{ height: `${Math.max(6, (point.views / maxViews) * 100)}%` }}
                  />
                </div>
                <span className="text-[9px] text-[var(--text-muted)]">
                  {point.date.slice(5)}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Breakdowns */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-[var(--border)] p-4 space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Devices
          </h3>
          {data.deviceBreakdown.length === 0 ? (
            <p className="text-xs text-[var(--text-muted)]">No data</p>
          ) : (
            <ul className="space-y-1.5 text-xs">
              {data.deviceBreakdown.map((d) => (
                <li key={d.device} className="flex justify-between">
                  <span className="capitalize">{d.device}</span>
                  <span className="font-medium">{d.count}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-xl border border-[var(--border)] p-4 space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Browsers
          </h3>
          {data.browserBreakdown.length === 0 ? (
            <p className="text-xs text-[var(--text-muted)]">No data</p>
          ) : (
            <ul className="space-y-1.5 text-xs">
              {data.browserBreakdown.map((b) => (
                <li key={b.browser} className="flex justify-between">
                  <span>{b.browser}</span>
                  <span className="font-medium">{b.count}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-xl border border-[var(--border)] p-4 space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Top Referrers
          </h3>
          {data.topReferrers.length === 0 ? (
            <p className="text-xs text-[var(--text-muted)]">No data</p>
          ) : (
            <ul className="space-y-1.5 text-xs">
              {data.topReferrers.map((r) => (
                <li key={r.referrer} className="flex justify-between gap-2">
                  <span className="truncate">{r.referrer}</span>
                  <span className="font-medium">{r.count}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Top Posts */}
      <section className="rounded-xl border border-[var(--border)] p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold">Top Posts (Click Inspect to see who viewed)</h2>
          <Link href="/admin/posts/new" className="text-xs underline">
            + Write Post
          </Link>
        </div>

        {data.topPosts.length === 0 ? (
          <p className="text-xs text-[var(--text-muted)]">No published posts yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[var(--border)] text-[var(--text-muted)]">
                <tr>
                  <th className="py-2 pr-4 font-medium">Title</th>
                  <th className="py-2 px-3 font-medium">Views</th>
                  <th className="py-2 px-3 font-medium">Unique</th>
                  <th className="py-2 px-3 font-medium">Likes</th>
                  <th className="py-2 pl-3 text-right font-medium">Visitors</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {data.topPosts.map((p) => (
                  <tr key={p._id}>
                    <td className="py-2.5 pr-4 font-medium">{p.title}</td>
                    <td className="py-2.5 px-3">{p.viewsCount}</td>
                    <td className="py-2.5 px-3">{p.uniqueViewsCount}</td>
                    <td className="py-2.5 px-3">{p.likesCount}</td>
                    <td className="py-2.5 pl-3 text-right">
                      <button
                        type="button"
                        onClick={() => inspectPost(p._id)}
                        className="rounded border border-[var(--border)] px-2.5 py-1 hover:bg-[var(--surface-hover)]"
                      >
                        Inspect
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Per-Post Viewer Details Modal */}
      {postDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--bg)] p-6 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-base font-semibold">{postDetail.post.title}</h3>
                <p className="text-xs text-[var(--text-muted)]">
                  {postDetail.post.viewsCount} total views · {postDetail.post.uniqueViewsCount} unique ·{' '}
                  {postDetail.periodUniqueVisitors} unique in last {days}d
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPostDetail(null)}
                className="rounded p-1 hover:bg-[var(--surface-hover)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Recent Visitor Sessions (Anonymized ID, Device, Browser, OS, Source)
              </h4>
              <div className="overflow-x-auto rounded-lg border border-[var(--border)]">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-muted)]">
                    <tr>
                      <th className="px-3 py-2">Visitor ID</th>
                      <th className="px-3 py-2">Device</th>
                      <th className="px-3 py-2">Browser / OS</th>
                      <th className="px-3 py-2">Referrer</th>
                      <th className="px-3 py-2">Country</th>
                      <th className="px-3 py-2">Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)]">
                    {postDetail.recentViewers.map((v) => (
                      <tr key={v._id}>
                        <td className="px-3 py-2 font-mono text-[11px]">
                          {v.visitorHash.slice(0, 10)}
                        </td>
                        <td className="px-3 py-2 capitalize">{v.deviceType}</td>
                        <td className="px-3 py-2">
                          {v.browser} / {v.os}
                        </td>
                        <td className="px-3 py-2">{v.referrer}</td>
                        <td className="px-3 py-2">{v.country}</td>
                        <td className="px-3 py-2 text-[var(--text-muted)]">
                          {new Date(v.createdAt).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
