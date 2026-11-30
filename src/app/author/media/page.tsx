'use client';

import { useEffect, useState } from 'react';
import { Check, Copy, FileText, Trash2, Upload } from 'lucide-react';
import { apiRequest, clientUploadMedia } from '@/lib/api';
import { resolveMediaUrl } from '@/lib/seo';
import type { MediaAsset } from '@/lib/types';

export default function AdminMediaPage() {
  const [items, setItems] = useState<MediaAsset[]>([]);
  const [kind, setKind] = useState<'' | 'image' | 'video' | 'document'>('');
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState('');
  const [error, setError] = useState('');

  async function load(filterKind = kind) {
    const qs = filterKind ? `?kind=${filterKind}&limit=60` : '?limit=60';
    const res = await apiRequest<{ items: MediaAsset[] }>(
      `/api/v1/admin/media${qs}`,
      { auth: true }
    );
    setItems(res.items);
  }

  useEffect(() => {
    void load(kind);
  }, [kind]);

  async function handleUpload(files: FileList | null) {
    if (!files || files.length === 0) return;
    setError('');
    setUploading(true);
    try {
      await clientUploadMedia(Array.from(files));
      await load(kind);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this media file permanently?')) return;
    await apiRequest(`/api/v1/admin/media/${id}`, {
      method: 'DELETE',
      auth: true
    });
    setItems((prev) => prev.filter((m) => m._id !== id));
  }

  async function copyUrl(id: string, url: string) {
    await navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(''), 1500);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold">Media Library</h1>
          <p className="text-xs text-[var(--text-muted)]">
            Upload images, videos, and PDF resume files.
          </p>
        </div>

        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-medium text-[var(--accent-fg)] hover:opacity-90">
          <Upload className="h-3.5 w-3.5" />
          {uploading ? 'Uploading...' : 'Upload Files'}
          <input
            type="file"
            multiple
            accept="image/*,video/*,application/pdf"
            className="hidden"
            onChange={(e) => handleUpload(e.target.files)}
          />
        </label>
      </div>

      {error && <p className="text-xs text-red-500">{error}</p>}

      <div className="flex gap-2 text-xs">
        {(['', 'image', 'video', 'document'] as const).map((k) => (
          <button
            key={k || 'all'}
            type="button"
            onClick={() => setKind(k)}
            className={`rounded-lg px-3 py-1.5 capitalize ${
              kind === k
                ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                : 'border border-[var(--border)] text-[var(--text-muted)]'
            }`}
          >
            {k || 'All'}
          </button>
        ))}
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[var(--border)] p-10 text-center text-sm text-[var(--text-muted)]">
          No media files uploaded yet.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {items.map((item) => (
            <div
              key={item._id}
              className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]"
            >
              <div className="flex h-40 items-center justify-center bg-[var(--bg-subtle)] border-b border-[var(--border)]">
                {item.kind === 'image' ? (
                  <img
                    src={resolveMediaUrl(item.url)}
                    alt={item.alt || item.originalName}
                    className="h-full w-full object-cover"
                  />
                ) : item.kind === 'video' ? (
                  <video
                    src={resolveMediaUrl(item.url)}
                    controls
                    className="h-full w-full bg-black object-contain"
                  />
                ) : (
                  <a
                    href={resolveMediaUrl(item.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-1 text-xs text-[var(--text-muted)] hover:text-[var(--text)]"
                  >
                    <FileText className="h-8 w-8" />
                    <span>Open PDF</span>
                  </a>
                )}
              </div>

              <div className="p-3 space-y-2 text-xs">
                <p className="truncate font-medium">{item.originalName}</p>
                <p className="text-[11px] text-[var(--text-muted)]">
                  {item.kind} · {(item.sizeBytes / 1024).toFixed(1)} KB
                </p>

                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => copyUrl(item._id, item.url)}
                    className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-2.5 py-1 hover:bg-[var(--surface-hover)]"
                  >
                    {copiedId === item._id ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-500" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copy URL
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item._id)}
                    className="rounded p-1.5 text-red-500 hover:bg-red-500/10"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
