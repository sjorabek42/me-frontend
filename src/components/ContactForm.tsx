'use client';

import { useState } from 'react';
import { Send } from 'lucide-react';
import { useI18n } from '@/components/I18nProvider';
import { apiRequest } from '@/lib/api';

export function ContactForm() {
  const { t } = useI18n();
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    company: '',
    phone: '',
    budget: '',
    message: '',
    website: '' // Honeypot
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('sending');
    setFeedback('');
    try {
      await apiRequest('/api/v1/contact', {
        method: 'POST',
        body: JSON.stringify(form)
      });
      setStatus('sent');
      setFeedback(t.contact.sentSuccess);
      setForm({
        name: '',
        email: '',
        subject: '',
        company: '',
        phone: '',
        budget: '',
        message: '',
        website: ''
      });
    } catch (err) {
      setStatus('error');
      setFeedback(err instanceof Error ? err.message : t.contact.sentError);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Honeypot hidden field */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={form.website}
        onChange={(e) => setForm({ ...form, website: e.target.value })}
        className="hidden"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1.5 text-xs font-medium">
          <span>{t.contact.name}</span>
          <input
            type="text"
            required
            minLength={2}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder={t.contact.namePlaceholder}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm font-normal outline-none focus:border-[var(--text)]"
          />
        </label>

        <label className="space-y-1.5 text-xs font-medium">
          <span>{t.contact.email}</span>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder={t.contact.emailPlaceholder}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm font-normal outline-none focus:border-[var(--text)]"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1.5 text-xs font-medium">
          <span>{t.contact.subject}</span>
          <input
            type="text"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            placeholder={t.contact.subjectPlaceholder}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm font-normal outline-none focus:border-[var(--text)]"
          />
        </label>

        <label className="space-y-1.5 text-xs font-medium">
          <span>{t.contact.company}</span>
          <input
            type="text"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder={t.contact.companyPlaceholder}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm font-normal outline-none focus:border-[var(--text)]"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1.5 text-xs font-medium">
          <span>{t.contact.phone}</span>
          <input
            type="text"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder={t.contact.phonePlaceholder}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm font-normal outline-none focus:border-[var(--text)]"
          />
        </label>

        <label className="space-y-1.5 text-xs font-medium">
          <span>{t.contact.budget}</span>
          <input
            type="text"
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
            placeholder={t.contact.budgetPlaceholder}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm font-normal outline-none focus:border-[var(--text)]"
          />
        </label>
      </div>

      <label className="block space-y-1.5 text-xs font-medium">
        <span>{t.contact.message}</span>
        <textarea
          required
          minLength={5}
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder={t.contact.messagePlaceholder}
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm font-normal outline-none focus:border-[var(--text)]"
        />
      </label>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[var(--accent-fg)] hover:opacity-90 disabled:opacity-50"
        >
          <Send className="h-4 w-4" />
          {status === 'sending' ? t.contact.sending : t.contact.send}
        </button>

        {feedback && (
          <p
            className={`text-sm ${
              status === 'error'
                ? 'text-red-500'
                : 'text-emerald-600 dark:text-emerald-400'
            }`}
          >
            {feedback}
          </p>
        )}
      </div>
    </form>
  );
}
