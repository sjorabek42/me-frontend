'use client';

import { useState } from 'react';
import { useI18n } from '@/components/I18nProvider';
import { apiRequest } from '@/lib/api';

export function NewsletterForm() {
  const { t } = useI18n();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('loading');
    try {
      await apiRequest('/api/v1/newsletter/subscribe', {
        method: 'POST',
        body: JSON.stringify({ email: email.trim() })
      });
      setStatus('success');
      setMessage(t.newsletter.success);
      setEmail('');
    } catch (err) {
      setStatus('error');
      setMessage(err instanceof Error ? err.message : t.newsletter.error);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={t.newsletter.placeholder}
        aria-label={t.newsletter.ariaLabel}
        className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm text-[var(--text)] outline-none focus:border-[var(--text)]"
      />
      <button
        type="submit"
        disabled={status === 'loading'}
        className="shrink-0 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent-fg)] transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {status === 'loading' ? t.newsletter.joining : t.newsletter.subscribe}
      </button>
      {message && (
        <p
          className={`text-xs sm:self-center ${
            status === 'error' ? 'text-red-500' : 'text-emerald-600 dark:text-emerald-400'
          }`}
        >
          {message}
        </p>
      )}
    </form>
  );
}
