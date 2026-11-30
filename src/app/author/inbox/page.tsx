'use client';

import { useEffect, useState } from 'react';
import { Check, Trash2 } from 'lucide-react';
import { apiRequest } from '@/lib/api';
import type { BlogComment, ContactMessage, Subscriber } from '@/lib/types';

export default function AdminInboxPage() {
  const [tab, setTab] = useState<'contacts' | 'comments' | 'subscribers'>('contacts');
  const [contacts, setContacts] = useState<ContactMessage[]>([]);
  const [comments, setComments] = useState<BlogComment[]>([]);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);

  async function loadAll() {
    const [cRes, cmRes, sRes] = await Promise.all([
      apiRequest<{ items: ContactMessage[] }>('/api/v1/admin/contacts?limit=50', { auth: true }),
      apiRequest<{ data: BlogComment[] }>('/api/v1/admin/blog/comments', { auth: true }),
      apiRequest<{ data: Subscriber[] }>('/api/v1/admin/subscribers', { auth: true })
    ]);
    setContacts(cRes.items);
    setComments(cmRes.data);
    setSubscribers(sRes.data);
  }

  useEffect(() => {
    void loadAll();
  }, []);

  async function setContactStatus(id: string, status: ContactMessage['status']) {
    await apiRequest(`/api/v1/admin/contacts/${id}`, {
      method: 'PATCH',
      auth: true,
      body: JSON.stringify({ status })
    });
    setContacts((prev) => prev.map((c) => (c._id === id ? { ...c, status } : c)));
  }

  async function deleteContact(id: string) {
    await apiRequest(`/api/v1/admin/contacts/${id}`, {
      method: 'DELETE',
      auth: true
    });
    setContacts((prev) => prev.filter((c) => c._id !== id));
  }

  async function moderateComment(id: string, status: 'approved' | 'spam') {
    await apiRequest(`/api/v1/admin/blog/comments/${id}`, {
      method: 'PATCH',
      auth: true,
      body: JSON.stringify({ status })
    });
    setComments((prev) => prev.map((c) => (c._id === id ? { ...c, status } : c)));
  }

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">Inbox, Comments & Subscribers</h1>

      <div className="flex gap-2 text-xs">
        <button
          type="button"
          onClick={() => setTab('contacts')}
          className={`rounded-lg px-3 py-1.5 ${
            tab === 'contacts'
              ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
              : 'border border-[var(--border)] text-[var(--text-muted)]'
          }`}
        >
          Contacts ({contacts.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('comments')}
          className={`rounded-lg px-3 py-1.5 ${
            tab === 'comments'
              ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
              : 'border border-[var(--border)] text-[var(--text-muted)]'
          }`}
        >
          Comments ({comments.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('subscribers')}
          className={`rounded-lg px-3 py-1.5 ${
            tab === 'subscribers'
              ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
              : 'border border-[var(--border)] text-[var(--text-muted)]'
          }`}
        >
          Subscribers ({subscribers.length})
        </button>
      </div>

      {tab === 'contacts' && (
        <div className="space-y-3">
          {contacts.length === 0 ? (
            <p className="text-sm text-[var(--text-muted)]">No messages yet.</p>
          ) : (
            contacts.map((m) => (
              <div
                key={m._id}
                className="rounded-xl border border-[var(--border)] p-4 space-y-2 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-semibold text-sm">{m.name}</span>{' '}
                    <span className="text-[var(--text-muted)]">({m.email})</span>
                    {m.company && <span className="text-[var(--text-muted)]"> · {m.company}</span>}
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={m.status}
                      onChange={(e) =>
                        setContactStatus(m._id, e.target.value as ContactMessage['status'])
                      }
                      className="rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-1"
                    >
                      <option value="unread">unread</option>
                      <option value="read">read</option>
                      <option value="replied">replied</option>
                      <option value="archived">archived</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => deleteContact(m._id)}
                      className="rounded p-1 text-red-500 hover:bg-red-500/10"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <p className="font-medium">{m.subject}</p>
                <p className="text-sm text-[var(--text)]/90 whitespace-pre-wrap">{m.message}</p>
                <p className="text-[11px] text-[var(--text-muted)]">
                  {new Date(m.createdAt).toLocaleString()}
                  {m.phone ? ` · ${m.phone}` : ''}
                  {m.budget ? ` · Budget: ${m.budget}` : ''}
                </p>
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'comments' && (
        <div className="space-y-3">
          {comments.length === 0 ? (
            <p className="text-sm text-[var(--text-muted)]">No comments yet.</p>
          ) : (
            comments.map((c) => (
              <div
                key={c._id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-[var(--border)] p-4 text-xs sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{c.authorName}</span>
                    <span className="rounded-full border border-[var(--border)] px-2 py-0.5 text-[10px] uppercase">
                      {c.status}
                    </span>
                  </div>
                  <p className="text-sm">{c.content}</p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => moderateComment(c._id, 'approved')}
                    className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-2.5 py-1 hover:bg-[var(--surface-hover)]"
                  >
                    <Check className="h-3 w-3 text-emerald-500" /> Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => moderateComment(c._id, 'spam')}
                    className="rounded border border-[var(--border)] px-2.5 py-1 text-red-500 hover:bg-red-500/10"
                  >
                    Spam
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'subscribers' && (
        <div className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] text-xs">
          {subscribers.length === 0 ? (
            <p className="p-4 text-[var(--text-muted)]">No subscribers yet.</p>
          ) : (
            subscribers.map((s) => (
              <div key={s._id} className="flex items-center justify-between p-3.5">
                <div>
                  <span className="font-medium">{s.email}</span>
                  {s.name && <span className="text-[var(--text-muted)]"> ({s.name})</span>}
                </div>
                <span className={s.active ? 'text-emerald-500' : 'text-[var(--text-muted)]'}>
                  {s.active ? 'Active' : 'Unsubscribed'}
                </span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
