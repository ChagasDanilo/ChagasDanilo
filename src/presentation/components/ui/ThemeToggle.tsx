'use client';

import { Moon, Sun } from 'lucide-react';
import { useEffect } from 'react';

const STORAGE_KEY = 'color-scheme';

function getSystemScheme(): 'light' | 'dark' {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getRenderedScheme(): 'light' | 'dark' {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta?.content === 'dark' || meta?.content === 'light') {
    return meta.content;
  }
  return getSystemScheme();
}

function applyScheme(value: 'light' | 'dark' | 'light dark') {
  let meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'color-scheme';
    document.head.appendChild(meta);
  }
  meta.content = value;
}

/**
 * Two-state accessible Sun/Moon toggle pill that follows the system scheme by
 * default, stores an explicit override only when diverging from system, and
 * syncs across browser tabs via the storage event.
 */
export function ThemeToggle() {
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      const next = event.newValue;
      applyScheme(next === 'light' || next === 'dark' ? next : 'light dark');
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const handleToggle = () => {
    const current = getRenderedScheme();
    const target: 'light' | 'dark' = current === 'dark' ? 'light' : 'dark';
    const system = getSystemScheme();

    if (target === system) {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors when site data is restricted.
      }
      applyScheme('light dark');
    } else {
      try {
        localStorage.setItem(STORAGE_KEY, target);
      } catch {
        // Ignore storage errors when site data is restricted.
      }
      applyScheme(target);
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="inline-flex items-center gap-1 min-h-[var(--target-size)] p-1 rounded-full bg-bg-subtle border border-border-base hover:border-border-strong transition-colors duration-200 cursor-pointer shrink-0"
    >
      {/* Active when light mode is rendered (click switches to dark) */}
      <span className="theme-indicator-light items-center gap-1">
        <span
          aria-hidden="true"
          className="inline-flex items-center justify-center size-8 rounded-full bg-navy-600 text-white shadow-ds-xs"
        >
          <Sun size={15} />
        </span>
        <span
          aria-hidden="true"
          className="inline-flex items-center justify-center size-8 rounded-full text-fg-muted"
        >
          <Moon size={15} />
        </span>
        <span className="sr-only">Ativar tema escuro</span>
      </span>

      {/* Active when dark mode is rendered (click switches to light) */}
      <span className="theme-indicator-dark items-center gap-1">
        <span
          aria-hidden="true"
          className="inline-flex items-center justify-center size-8 rounded-full text-fg-muted"
        >
          <Sun size={15} />
        </span>
        <span
          aria-hidden="true"
          className="inline-flex items-center justify-center size-8 rounded-full bg-teal-600 text-white shadow-ds-xs"
        >
          <Moon size={15} />
        </span>
        <span className="sr-only">Ativar tema claro</span>
      </span>
    </button>
  );
}
