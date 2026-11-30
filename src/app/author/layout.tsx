'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { LogOut } from 'lucide-react';
import { apiRequest, clearStoredTokens, getStoredTokens } from '@/lib/api';

const ADMIN_TABS = [
  { href: '/author', label: 'Analytics' },
  { href: '/author/posts', label: 'Blog Posts' },
  { href: '/author/media', label: 'Media' },
  { href: '/author/portfolio', label: 'Portfolio & Resume' },
  { href: '/author/inbox', label: 'Inbox & Comments' }
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [checked, setChecked] = useState(false);

  const isLoginPage = pathname === '/author/login';

  useEffect(() => {
    if (isLoginPage) {
      setChecked(true);
      return;
    }

    const { accessToken, refreshToken } = getStoredTokens();
    if (!accessToken && !refreshToken) {
      router.replace('/author/login');
      return;
    }

    apiRequest('/api/v1/auth/me', { auth: true })
      .then(() => setChecked(true))
      .catch(() => {
        clearStoredTokens();
        router.replace('/author/login');
      });
  }, [isLoginPage, router]);

  async function handleLogout() {
    const { refreshToken } = getStoredTokens();
    await apiRequest('/api/v1/auth/logout', {
      method: 'POST',
      body: JSON.stringify({ refreshToken })
    }).catch(() => undefined);
    clearStoredTokens();
    router.replace('/author/login');
  }

  if (isLoginPage) return <>{children}</>;
  if (!checked) {
    return (
      <div className="py-20 text-center text-sm text-[var(--text-muted)]">
        Verifying session...
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
        <nav aria-label="Admin sections" className="flex flex-wrap gap-2">
          {ADMIN_TABS.map((tab) => {
            const active =
              tab.href === '/author'
                ? pathname === '/author'
                : pathname.startsWith(tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                    : 'border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text)]"
        >
          <LogOut className="h-3.5 w-3.5" /> Sign Out
        </button>
      </div>

      {children}
    </div>
  );
}
