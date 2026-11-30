'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useI18n } from './I18nProvider';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Navbar({ ownerName }: { ownerName: string }) {
  const pathname = usePathname();
  const { t } = useI18n();
  const [dark, setDark] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '/blog', label: t.nav.blog },
    { href: '/projects', label: t.nav.projects },
    { href: '/resume', label: t.nav.resume },
    { href: '/contact', label: t.nav.contact }
  ];

  useEffect(() => {
    const saved = localStorage.getItem('pf_theme');
    const prefersDark =
      saved === 'dark' ||
      (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
    setDark(prefersDark);
    document.documentElement.classList.toggle('dark', prefersDark);
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('pf_theme', next ? 'dark' : 'light');
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="text-sm font-semibold tracking-tight text-[var(--text)] transition-opacity hover:opacity-75"
        >
          {ownerName}
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 sm:flex"
        >
          {navLinks.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm transition-colors ${
                  active
                    ? 'font-medium text-[var(--text)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/author"
            className={`text-xs rounded-full border border-[var(--border)] px-3 py-1 transition-colors ${
              pathname.startsWith('/author')
                ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text)]'
            }`}
          >
            {t.nav.author}
          </Link>
          <LanguageSwitcher />
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t.nav.toggleTheme}
            className="rounded-lg p-2 text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </nav>

        <div className="flex items-center gap-2 sm:hidden">
          <LanguageSwitcher compact />
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t.nav.toggleTheme}
            className="rounded-lg p-2 text-[var(--text-muted)]"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={t.nav.toggleMenu}
            className="rounded-lg p-2 text-[var(--text-muted)]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-[var(--border)] bg-[var(--bg)] px-4 py-3 sm:hidden"
        >
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-2 py-2 text-sm text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/author"
              onClick={() => setMobileOpen(false)}
              className="rounded-md px-2 py-2 text-sm text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
            >
              {t.nav.author}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
