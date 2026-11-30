'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ExternalLink, Pencil, Plus, Trash2 } from 'lucide-react';
import { apiRequest } from '@/lib/api';
import type { BlogPost } from '@/lib/types';

export default function AdminPostsPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const res = await apiRequest<{ items: BlogPost[] }>(
        '/api/v1/admin/blog/posts?limit=50',
        { auth: true }
      );
      setPosts(res.items);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  async function handleDelete(id: string) {
    if (!confirm('Delete this post permanently?')) return;
    await apiRequest(`/api/v1/admin/blog/posts/${id}`, {
      method: 'DELETE',
      auth: true
    });
    setPosts((prev) => prev.filter((p) => p._id !== id));
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">Blog Posts</h1>
          <p className="text-xs text-[var(--text-muted)]">
            Create, edit, publish, and track your articles.
          </p>
        </div>
        <Link
          href="/author/posts/new"
          className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-medium text-[var(--accent-fg)] hover:opacity-90"
        >
          <Plus className="h-3.5 w-3.5" /> New Post
        </Link>
      </div>

      {loading ? (
        <p className="text-sm text-[var(--text-muted)]">Loading posts...</p>
      ) : posts.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[var(--border)] p-10 text-center text-sm text-[var(--text-muted)]">
          No posts yet. Click &ldquo;New Post&rdquo; to write your first article.
        </div>
      ) : (
        <div className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)]">
          {posts.map((post) => (
            <div
              key={post._id}
              className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-medium uppercase ${
                      post.status === 'published'
                        ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                        : 'bg-zinc-500/15 text-[var(--text-muted)]'
                    }`}
                  >
                    {post.status}
                  </span>
                  <span className="text-[var(--text-muted)]">{post.category}</span>
                  <span className="text-[var(--text-muted)]">·</span>
                  <span className="text-[var(--text-muted)]">
                    {post.viewsCount} views ({post.uniqueViewsCount} unique)
                  </span>
                </div>
                <p className="font-medium text-sm">{post.title}</p>
              </div>

              <div className="flex items-center gap-2 text-xs">
                {post.status === 'published' && (
                  <Link
                    href={`/blog/${post.slug}`}
                    target="_blank"
                    className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-2.5 py-1.5 hover:bg-[var(--surface-hover)]"
                  >
                    <ExternalLink className="h-3 w-3" /> View
                  </Link>
                )}
                <Link
                  href={`/author/posts/${post._id}`}
                  className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-2.5 py-1.5 hover:bg-[var(--surface-hover)]"
                >
                  <Pencil className="h-3 w-3" /> Edit
                </Link>
                <button
                  type="button"
                  onClick={() => handleDelete(post._id)}
                  className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-2.5 py-1.5 text-red-500 hover:bg-red-500/10"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
