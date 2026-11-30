'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowDown,
  ArrowUp,
  Code2,
  Eye,
  Heading,
  Image as ImageIcon,
  Link2,
  List,
  Minus,
  Plus,
  Quote,
  Save,
  Sparkles,
  Table,
  Trash2,
  Type,
  Upload,
  Video
} from 'lucide-react';
import { BlockRenderer } from '@/components/BlockRenderer';
import { apiRequest, clientUploadMedia } from '@/lib/api';
import type { BlogPost, ContentBlock } from '@/lib/types';

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

const BLOCK_TEMPLATES: Array<{
  type: ContentBlock['type'];
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
  create: () => ContentBlock;
}> = [
  {
    type: 'heading',
    label: 'Heading',
    Icon: Heading,
    create: () => ({ id: uid(), type: 'heading', level: 2, text: 'Section Heading' })
  },
  {
    type: 'paragraph',
    label: 'Paragraph',
    Icon: Type,
    create: () => ({ id: uid(), type: 'paragraph', format: 'plain', text: '' })
  },
  {
    type: 'image',
    label: 'Image',
    Icon: ImageIcon,
    create: () => ({ id: uid(), type: 'image', url: '', alt: '', caption: '' })
  },
  {
    type: 'video',
    label: 'Video',
    Icon: Video,
    create: () => ({ id: uid(), type: 'video', url: '', provider: 'upload', caption: '' })
  },
  {
    type: 'link',
    label: 'Link Card',
    Icon: Link2,
    create: () => ({ id: uid(), type: 'link', url: 'https://', title: '', description: '' })
  },
  {
    type: 'code',
    label: 'Code',
    Icon: Code2,
    create: () => ({ id: uid(), type: 'code', language: 'typescript', filename: '', code: '' })
  },
  {
    type: 'quote',
    label: 'Quote',
    Icon: Quote,
    create: () => ({ id: uid(), type: 'quote', text: '', author: '' })
  },
  {
    type: 'callout',
    label: 'Callout',
    Icon: Sparkles,
    create: () => ({ id: uid(), type: 'callout', variant: 'tip', title: 'Note', text: '' })
  },
  {
    type: 'list',
    label: 'List',
    Icon: List,
    create: () => ({
      id: uid(),
      type: 'list',
      style: 'unordered',
      items: [{ text: 'First item', checked: false }]
    })
  },
  {
    type: 'table',
    label: 'Table',
    Icon: Table,
    create: () => ({
      id: uid(),
      type: 'table',
      headers: ['Column 1', 'Column 2'],
      rows: [['Value 1', 'Value 2']]
    })
  },
  {
    type: 'divider',
    label: 'Divider',
    Icon: Minus,
    create: () => ({ id: uid(), type: 'divider' })
  }
];

export function PostBlockEditor({ initialPost }: { initialPost?: BlogPost }) {
  const router = useRouter();
  const isEditing = Boolean(initialPost?._id);

  const [title, setTitle] = useState(initialPost?.title || '');
  const [slug, setSlug] = useState(initialPost?.slug || '');
  const [excerpt, setExcerpt] = useState(initialPost?.excerpt || '');
  const [coverImageUrl, setCoverImageUrl] = useState(initialPost?.coverImageUrl || '');
  const [category, setCategory] = useState(initialPost?.category || 'Engineering');
  const [tagsText, setTagsText] = useState((initialPost?.tags || []).join(', '));
  const [status, setStatus] = useState<'draft' | 'published' | 'archived'>(
    initialPost?.status || 'draft'
  );
  const [featured, setFeatured] = useState(Boolean(initialPost?.featured));
  const [allowComments, setAllowComments] = useState(
    initialPost?.allowComments ?? true
  );
  const [metaTitle, setMetaTitle] = useState(initialPost?.seo?.metaTitle || '');
  const [metaDescription, setMetaDescription] = useState(
    initialPost?.seo?.metaDescription || ''
  );

  const [blocks, setBlocks] = useState<ContentBlock[]>(
    initialPost?.contentBlocks && initialPost.contentBlocks.length > 0
      ? initialPost.contentBlocks
      : [
          { id: uid(), type: 'heading', level: 2, text: 'Introduction' },
          { id: uid(), type: 'paragraph', format: 'plain', text: '' }
        ]
  );

  const [previewMode, setPreviewMode] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploadingIdx, setUploadingIdx] = useState<number | 'cover' | null>(null);
  const [error, setError] = useState('');

  function addBlock(block: ContentBlock) {
    setBlocks((prev) => [...prev, block]);
  }

  function updateBlock(index: number, next: ContentBlock) {
    setBlocks((prev) => prev.map((b, i) => (i === index ? next : b)));
  }

  function moveBlock(index: number, dir: -1 | 1) {
    const target = index + dir;
    if (target < 0 || target >= blocks.length) return;
    setBlocks((prev) => {
      const copy = [...prev];
      const temp = copy[index]!;
      copy[index] = copy[target]!;
      copy[target] = temp;
      return copy;
    });
  }

  function removeBlock(index: number) {
    setBlocks((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleFileUpload(
    file: File | undefined,
    target: number | 'cover'
  ) {
    if (!file) return;
    setUploadingIdx(target);
    try {
      const uploaded = await clientUploadMedia([file]);
      const url = uploaded[0]?.url;
      if (!url) return;
      if (target === 'cover') {
        setCoverImageUrl(url);
      } else {
        const current = blocks[target];
        if (current && (current.type === 'image' || current.type === 'video')) {
          updateBlock(target, { ...current, url });
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploadingIdx(null);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSaving(true);

    const payload = {
      title,
      ...(slug.trim() ? { slug: slug.trim() } : {}),
      excerpt,
      coverImageUrl,
      category: category.trim() || 'General',
      tags: tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      status,
      featured,
      allowComments,
      contentBlocks: blocks,
      seo: {
        metaTitle,
        metaDescription,
        ogImageUrl: coverImageUrl,
        canonicalUrl: ''
      }
    };

    try {
      if (isEditing && initialPost) {
        await apiRequest(`/api/v1/admin/blog/posts/${initialPost._id}`, {
          method: 'PATCH',
          auth: true,
          body: JSON.stringify(payload)
        });
      } else {
        await apiRequest('/api/v1/admin/blog/posts', {
          method: 'POST',
          auth: true,
          body: JSON.stringify(payload)
        });
      }
      router.push('/admin/posts');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save post');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSave} className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-semibold">
          {isEditing ? 'Edit Blog Post' : 'Write New Blog Post'}
        </h1>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPreviewMode((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-medium hover:bg-[var(--surface-hover)]"
          >
            <Eye className="h-3.5 w-3.5" />
            {previewMode ? 'Back to Editor' : 'Preview'}
          </button>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-medium text-[var(--accent-fg)] hover:opacity-90 disabled:opacity-50"
          >
            <Save className="h-3.5 w-3.5" />
            {saving ? 'Saving...' : 'Save Post'}
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-500">
          {error}
        </div>
      )}

      {previewMode ? (
        <div className="mx-auto max-w-3xl rounded-xl border border-[var(--border)] p-6 sm:p-8 space-y-6">
          <h2 className="text-2xl font-bold">{title || 'Untitled Post'}</h2>
          {excerpt && <p className="text-sm text-[var(--text-muted)]">{excerpt}</p>}
          <BlockRenderer blocks={blocks} />
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Content Blocks Column */}
          <div className="space-y-5 lg:col-span-2">
            <div className="space-y-3 rounded-xl border border-[var(--border)] p-4">
              <input
                type="text"
                required
                minLength={3}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Post Title *"
                className="w-full bg-transparent text-xl font-semibold outline-none placeholder:text-[var(--text-muted)]"
              />
              <textarea
                rows={2}
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="Short summary / excerpt (also used for SEO description)..."
                className="w-full resize-none bg-transparent text-sm text-[var(--text-muted)] outline-none"
              />
            </div>

            {/* Blocks Stack */}
            <div className="space-y-3">
              {blocks.map((block, idx) => (
                <div
                  key={block.id}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 space-y-3"
                >
                  <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                    <span className="font-mono uppercase">{block.type}</span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => moveBlock(idx, -1)}
                        className="rounded p-1 hover:bg-[var(--surface-hover)]"
                        title="Move up"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveBlock(idx, 1)}
                        className="rounded p-1 hover:bg-[var(--surface-hover)]"
                        title="Move down"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeBlock(idx)}
                        className="rounded p-1 text-red-500 hover:bg-red-500/10"
                        title="Remove block"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {block.type === 'heading' && (
                    <div className="flex gap-2">
                      <select
                        value={block.level}
                        onChange={(e) =>
                          updateBlock(idx, {
                            ...block,
                            level: Number(e.target.value) as 1 | 2 | 3 | 4 | 5 | 6
                          })
                        }
                        className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2 py-1.5 text-xs"
                      >
                        {[1, 2, 3, 4, 5, 6].map((lvl) => (
                          <option key={lvl} value={lvl}>
                            H{lvl}
                          </option>
                        ))}
                      </select>
                      <input
                        type="text"
                        value={block.text}
                        onChange={(e) =>
                          updateBlock(idx, { ...block, text: e.target.value })
                        }
                        placeholder="Heading text..."
                        className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-sm font-medium outline-none"
                      />
                    </div>
                  )}

                  {block.type === 'paragraph' && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                        <span>Text content (or switch to rich spans)</span>
                        <button
                          type="button"
                          onClick={() => {
                            if (block.spans && block.spans.length > 0) {
                              updateBlock(idx, {
                                ...block,
                                format: 'plain',
                                text: block.spans.map((s) => s.text).join(''),
                                spans: undefined
                              });
                            } else {
                              updateBlock(idx, {
                                ...block,
                                format: 'rich',
                                spans: [
                                  { text: block.text || 'Normal text ' },
                                  { text: 'bold text', bold: true }
                                ]
                              });
                            }
                          }}
                          className="underline"
                        >
                          {block.spans ? 'Use plain text' : 'Use rich spans (bold/italic/link)'}
                        </button>
                      </div>

                      {block.spans ? (
                        <div className="space-y-2">
                          {block.spans.map((sp, sIdx) => (
                            <div key={sIdx} className="flex flex-wrap items-center gap-1.5 rounded border border-[var(--border)] p-2">
                              <input
                                type="text"
                                value={sp.text}
                                onChange={(e) => {
                                  const next = [...(block.spans || [])];
                                  next[sIdx] = { ...sp, text: e.target.value };
                                  updateBlock(idx, { ...block, spans: next });
                                }}
                                placeholder="Text segment"
                                className="min-w-[160px] flex-1 rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-1 text-xs"
                              />
                              {(['bold', 'italic', 'underline', 'code'] as const).map((flag) => (
                                <button
                                  key={flag}
                                  type="button"
                                  onClick={() => {
                                    const next = [...(block.spans || [])];
                                    next[sIdx] = { ...sp, [flag]: !sp[flag] };
                                    updateBlock(idx, { ...block, spans: next });
                                  }}
                                  className={`rounded px-2 py-1 text-[10px] border ${
                                    sp[flag]
                                      ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                                      : 'border-[var(--border)]'
                                  }`}
                                >
                                  {flag}
                                </button>
                              ))}
                              <input
                                type="text"
                                value={sp.href || ''}
                                onChange={(e) => {
                                  const next = [...(block.spans || [])];
                                  next[sIdx] = { ...sp, href: e.target.value || undefined };
                                  updateBlock(idx, { ...block, spans: next });
                                }}
                                placeholder="Link URL (optional)"
                                className="w-36 rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-1 text-xs"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  const next = (block.spans || []).filter((_, j) => j !== sIdx);
                                  updateBlock(idx, { ...block, spans: next });
                                }}
                                className="text-xs text-red-500 px-1"
                              >
                                ×
                              </button>
                            </div>
                          ))}
                          <button
                            type="button"
                            onClick={() =>
                              updateBlock(idx, {
                                ...block,
                                spans: [...(block.spans || []), { text: ' ' }]
                              })
                            }
                            className="inline-flex items-center gap-1 text-xs underline"
                          >
                            <Plus className="h-3 w-3" /> Add formatted segment
                          </button>
                        </div>
                      ) : (
                        <textarea
                          rows={4}
                          value={block.text || ''}
                          onChange={(e) =>
                            updateBlock(idx, { ...block, text: e.target.value })
                          }
                          placeholder="Write paragraph text..."
                          className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3 text-sm outline-none"
                        />
                      )}
                    </div>
                  )}

                  {block.type === 'image' && (
                    <div className="space-y-2">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={block.url}
                          onChange={(e) =>
                            updateBlock(idx, { ...block, url: e.target.value })
                          }
                          placeholder="Image URL or upload →"
                          className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs"
                        />
                        <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs hover:bg-[var(--surface-hover)]">
                          <Upload className="h-3.5 w-3.5" />
                          {uploadingIdx === idx ? 'Uploading...' : 'Upload'}
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handleFileUpload(e.target.files?.[0], idx)}
                          />
                        </label>
                      </div>
                      <div className="grid gap-2 sm:grid-cols-2">
                        <input
                          type="text"
                          value={block.alt || ''}
                          onChange={(e) =>
                            updateBlock(idx, { ...block, alt: e.target.value })
                          }
                          placeholder="Alt text (for SEO)"
                          className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs"
                        />
                        <input
                          type="text"
                          value={block.caption || ''}
                          onChange={(e) =>
                            updateBlock(idx, { ...block, caption: e.target.value })
                          }
                          placeholder="Caption (optional)"
                          className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs"
                        />
                      </div>
                    </div>
                  )}

                  {block.type === 'video' && (
                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-2">
                        <select
                          value={block.provider || 'upload'}
                          onChange={(e) =>
                            updateBlock(idx, {
                              ...block,
                              provider: e.target.value as 'upload' | 'youtube' | 'vimeo' | 'external'
                            })
                          }
                          className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2 py-1.5 text-xs"
                        >
                          <option value="upload">Uploaded Video</option>
                          <option value="youtube">YouTube</option>
                          <option value="vimeo">Vimeo</option>
                          <option value="external">External URL</option>
                        </select>
                        <input
                          type="text"
                          value={block.url}
                          onChange={(e) =>
                            updateBlock(idx, { ...block, url: e.target.value })
                          }
                          placeholder="Video URL or upload MP4/WebM →"
                          className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs"
                        />
                        <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs hover:bg-[var(--surface-hover)]">
                          <Upload className="h-3.5 w-3.5" />
                          {uploadingIdx === idx ? 'Uploading...' : 'Upload'}
                          <input
                            type="file"
                            accept="video/*"
                            className="hidden"
                            onChange={(e) => handleFileUpload(e.target.files?.[0], idx)}
                          />
                        </label>
                      </div>
                      <input
                        type="text"
                        value={block.caption || ''}
                        onChange={(e) =>
                          updateBlock(idx, { ...block, caption: e.target.value })
                        }
                        placeholder="Video caption (optional)"
                        className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs"
                      />
                    </div>
                  )}

                  {block.type === 'link' && (
                    <div className="space-y-2">
                      <input
                        type="url"
                        value={block.url}
                        onChange={(e) =>
                          updateBlock(idx, { ...block, url: e.target.value })
                        }
                        placeholder="https://..."
                        className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs"
                      />
                      <div className="grid gap-2 sm:grid-cols-2">
                        <input
                          type="text"
                          value={block.title || ''}
                          onChange={(e) =>
                            updateBlock(idx, { ...block, title: e.target.value })
                          }
                          placeholder="Link title"
                          className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs"
                        />
                        <input
                          type="text"
                          value={block.description || ''}
                          onChange={(e) =>
                            updateBlock(idx, { ...block, description: e.target.value })
                          }
                          placeholder="Short description"
                          className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs"
                        />
                      </div>
                    </div>
                  )}

                  {block.type === 'code' && (
                    <div className="space-y-2">
                      <div className="grid gap-2 sm:grid-cols-2">
                        <input
                          type="text"
                          value={block.language || ''}
                          onChange={(e) =>
                            updateBlock(idx, { ...block, language: e.target.value })
                          }
                          placeholder="Language (e.g. typescript, bash)"
                          className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-mono"
                        />
                        <input
                          type="text"
                          value={block.filename || ''}
                          onChange={(e) =>
                            updateBlock(idx, { ...block, filename: e.target.value })
                          }
                          placeholder="Filename (optional)"
                          className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-mono"
                        />
                      </div>
                      <textarea
                        rows={5}
                        value={block.code}
                        onChange={(e) =>
                          updateBlock(idx, { ...block, code: e.target.value })
                        }
                        placeholder="Paste code..."
                        className="w-full rounded-lg border border-[var(--border)] bg-zinc-950 p-3 font-mono text-xs text-zinc-100 outline-none"
                      />
                    </div>
                  )}

                  {block.type === 'quote' && (
                    <div className="space-y-2">
                      <textarea
                        rows={2}
                        value={block.text}
                        onChange={(e) =>
                          updateBlock(idx, { ...block, text: e.target.value })
                        }
                        placeholder="Quote text..."
                        className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] p-2.5 text-sm"
                      />
                      <input
                        type="text"
                        value={block.author || ''}
                        onChange={(e) =>
                          updateBlock(idx, { ...block, author: e.target.value })
                        }
                        placeholder="Author (optional)"
                        className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs"
                      />
                    </div>
                  )}

                  {block.type === 'callout' && (
                    <div className="space-y-2">
                      <div className="flex gap-2">
                        <select
                          value={block.variant || 'info'}
                          onChange={(e) =>
                            updateBlock(idx, {
                              ...block,
                              variant: e.target.value as 'info' | 'warning' | 'tip' | 'danger'
                            })
                          }
                          className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2 py-1.5 text-xs"
                        >
                          <option value="info">Info</option>
                          <option value="tip">Tip</option>
                          <option value="warning">Warning</option>
                          <option value="danger">Danger</option>
                        </select>
                        <input
                          type="text"
                          value={block.title || ''}
                          onChange={(e) =>
                            updateBlock(idx, { ...block, title: e.target.value })
                          }
                          placeholder="Callout title"
                          className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs"
                        />
                      </div>
                      <textarea
                        rows={2}
                        value={block.text}
                        onChange={(e) =>
                          updateBlock(idx, { ...block, text: e.target.value })
                        }
                        placeholder="Callout message..."
                        className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] p-2.5 text-sm"
                      />
                    </div>
                  )}

                  {block.type === 'list' && (
                    <div className="space-y-2">
                      <select
                        value={block.style}
                        onChange={(e) =>
                          updateBlock(idx, {
                            ...block,
                            style: e.target.value as 'ordered' | 'unordered' | 'checklist'
                          })
                        }
                        className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2 py-1.5 text-xs"
                      >
                        <option value="unordered">Bullet List</option>
                        <option value="ordered">Numbered List</option>
                        <option value="checklist">Checklist</option>
                      </select>

                      {block.items.map((it, itemIdx) => (
                        <div key={itemIdx} className="flex items-center gap-2">
                          {block.style === 'checklist' && (
                            <input
                              type="checkbox"
                              checked={Boolean(it.checked)}
                              onChange={(e) => {
                                const next = [...block.items];
                                next[itemIdx] = { ...it, checked: e.target.checked };
                                updateBlock(idx, { ...block, items: next });
                              }}
                            />
                          )}
                          <input
                            type="text"
                            value={it.text}
                            onChange={(e) => {
                              const next = [...block.items];
                              next[itemIdx] = { ...it, text: e.target.value };
                              updateBlock(idx, { ...block, items: next });
                            }}
                            className="flex-1 rounded border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              if (block.items.length <= 1) return;
                              updateBlock(idx, {
                                ...block,
                                items: block.items.filter((_, j) => j !== itemIdx)
                              });
                            }}
                            className="text-xs text-red-500 px-1"
                          >
                            ×
                          </button>
                        </div>
                      ))}

                      <button
                        type="button"
                        onClick={() =>
                          updateBlock(idx, {
                            ...block,
                            items: [...block.items, { text: '', checked: false }]
                          })
                        }
                        className="text-xs underline"
                      >
                        + Add item
                      </button>
                    </div>
                  )}

                  {block.type === 'table' && (
                    <div className="space-y-2 text-xs">
                      <input
                        type="text"
                        value={block.headers.join(' | ')}
                        onChange={(e) =>
                          updateBlock(idx, {
                            ...block,
                            headers: e.target.value.split('|').map((s) => s.trim())
                          })
                        }
                        placeholder="Headers separated by | (e.g. Name | Role)"
                        className="w-full rounded border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5"
                      />
                      <textarea
                        rows={3}
                        value={block.rows.map((r) => r.join(' | ')).join('\n')}
                        onChange={(e) =>
                          updateBlock(idx, {
                            ...block,
                            rows: e.target.value
                              .split('\n')
                              .map((line) => line.split('|').map((c) => c.trim()))
                          })
                        }
                        placeholder="Rows separated by new lines and |"
                        className="w-full rounded border border-[var(--border)] bg-[var(--bg)] p-2.5 font-mono"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Add Block Toolbar */}
            <div className="rounded-xl border border-dashed border-[var(--border)] p-4">
              <p className="mb-3 text-xs font-medium text-[var(--text-muted)]">
                Add content block
              </p>
              <div className="flex flex-wrap gap-2">
                {BLOCK_TEMPLATES.map((tpl) => {
                  const Icon = tpl.Icon;
                  return (
                    <button
                      key={tpl.type}
                      type="button"
                      onClick={() => addBlock(tpl.create())}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs hover:border-[var(--text)]"
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {tpl.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Post Settings & SEO Sidebar */}
          <aside className="space-y-4">
            <div className="space-y-3 rounded-xl border border-[var(--border)] p-4 text-xs">
              <h2 className="font-semibold">Publish & Metadata</h2>

              <label className="block space-y-1">
                <span className="text-[var(--text-muted)]">Status</span>
                <select
                  value={status}
                  onChange={(e) =>
                    setStatus(e.target.value as 'draft' | 'published' | 'archived')
                  }
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs"
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </select>
              </label>

              <label className="block space-y-1">
                <span className="text-[var(--text-muted)]">Custom Slug (optional)</span>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="auto-generated-from-title"
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-[var(--text-muted)]">Category</span>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-[var(--text-muted)]">Tags (comma separated)</span>
                <input
                  type="text"
                  value={tagsText}
                  onChange={(e) => setTagsText(e.target.value)}
                  placeholder="nodejs, nextjs, mongodb"
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs"
                />
              </label>

              <div className="space-y-1">
                <span className="text-[var(--text-muted)]">Cover Image URL</span>
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    value={coverImageUrl}
                    onChange={(e) => setCoverImageUrl(e.target.value)}
                    placeholder="/uploads/images/..."
                    className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs"
                  />
                  <label className="inline-flex cursor-pointer items-center rounded-lg border border-[var(--border)] px-2.5 py-2 hover:bg-[var(--surface-hover)]">
                    <Upload className="h-3.5 w-3.5" />
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFileUpload(e.target.files?.[0], 'cover')}
                    />
                  </label>
                </div>
              </div>

              <label className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                />
                <span>Featured article</span>
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={allowComments}
                  onChange={(e) => setAllowComments(e.target.checked)}
                />
                <span>Allow comments</span>
              </label>
            </div>

            <div className="space-y-3 rounded-xl border border-[var(--border)] p-4 text-xs">
              <h2 className="font-semibold">SEO Settings (Google & Yandex)</h2>
              <label className="block space-y-1">
                <span className="text-[var(--text-muted)]">Meta Title</span>
                <input
                  type="text"
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                  placeholder="Defaults to post title"
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-[var(--text-muted)]">Meta Description</span>
                <textarea
                  rows={3}
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  placeholder="Defaults to excerpt"
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] p-2.5 text-xs"
                />
              </label>
            </div>
          </aside>
        </div>
      )}
    </form>
  );
}
