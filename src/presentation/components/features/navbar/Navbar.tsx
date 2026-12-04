'use client';

import { Menu, X } from 'lucide-react';
import { useState, useEffect, useRef, useSyncExternalStore } from 'react';
import { Logo } from '@/src/presentation/components/ui/Logo';
import { ThemeToggle } from '@/src/presentation/components/ui/ThemeToggle';

const NAV_LINKS = [
  { href: '#top', label: 'Início' },
  { href: '#about', label: 'Sobre' },
  { href: '#skills', label: 'Stack' },
  { href: '#projects', label: 'Projetos' },
  { href: '#experience', label: 'Experiência' },
  { href: '#contact', label: 'Contato' },
] as const;

const TRACKED_SECTIONS = [
  'about',
  'skills',
  'projects',
  'experience',
  'certificates',
  'contact',
] as const;

const WIDE_QUERY = '(min-width: 768px)';

function subscribeWide(onChange: () => void) {
  const media = window.matchMedia(WIDE_QUERY);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

function getIsWide() {
  return window.matchMedia(WIDE_QUERY).matches;
}

function subscribeNever() {
  return () => {};
}

function getPopoverSupported() {
  return Object.hasOwn(HTMLElement.prototype, 'popover');
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('top');
  const [mobileOpen, setMobileOpen] = useState(false);
  const isWide = useSyncExternalStore(subscribeWide, getIsWide, () => false);
  const popoverSupported = useSyncExternalStore(subscribeNever, getPopoverSupported, () => true);
  const menuRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const updateScrollState = () => {
      setScrolled(window.scrollY > 12);

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;

      if (atBottom) {
        setActive('contact');
        return;
      }

      const threshold = window.scrollY + 160;
      let current = 'top';
      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= threshold) {
          current = id === 'certificates' ? 'experience' : id;
        }
      }
      setActive(current);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('hashchange', updateScrollState);
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('hashchange', updateScrollState);
    };
  }, []);

  useEffect(() => {
    const media = window.matchMedia(WIDE_QUERY);
    const closeOnWide = () => {
      if (media.matches) {
        setMobileOpen(false);
      }
    };

    media.addEventListener('change', closeOnWide);
    return () => media.removeEventListener('change', closeOnWide);
  }, []);

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;

    const handleToggle = (event: Event) => {
      const toggleEvent = event as ToggleEvent;
      setMobileOpen(toggleEvent.newState === 'open');
    };

    menu.addEventListener('toggle', handleToggle);
    return () => menu.removeEventListener('toggle', handleToggle);
  }, []);

  const closeMenu = () => {
    const menu = menuRef.current;
    if (menu && popoverSupported && !isWide && menu.matches(':popover-open')) {
      menu.hidePopover();
    }
    setMobileOpen(false);
  };

  const handleFallbackToggle = () => {
    if (!popoverSupported) {
      setMobileOpen((prev) => !prev);
    }
  };

  const usePopoverAttr = popoverSupported && !isWide;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 bg-bg-base/90 backdrop-blur-md border-b border-border-base pt-[env(safe-area-inset-top,0px)] transition-shadow duration-200 ${
        scrolled ? 'shadow-ds-sm' : ''
      }`}
    >
      <nav
        aria-label="Principal"
        className="relative max-w-6xl mx-auto px-5 sm:px-8 min-h-16 py-2 flex items-center justify-between gap-4"
      >
        <a
          href="#top"
          aria-label="Danilo Chagas, voltar ao início"
          className="inline-flex items-center min-h-[var(--target-size)] px-1.5 -ml-1.5 rounded-lg hover:opacity-90 transition-opacity duration-200"
        >
          <Logo />
        </a>

        {/* Centered navigation links on desktop, native popover drawer on mobile */}
        <ul
          ref={menuRef}
          id="site-menu"
          popover={usePopoverAttr ? 'auto' : undefined}
          className={`site-menu ${
            !popoverSupported && !isWide && !mobileOpen
              ? 'hidden md:flex'
              : !popoverSupported && !isWide && mobileOpen
                ? 'fixed top-[calc(4.5rem+env(safe-area-inset-top,0px))] right-5 left-5 flex flex-col'
                : 'flex-col'
          } md:flex-row md:static md:flex md:items-center md:gap-1 p-2 md:p-0 rounded-2xl md:rounded-none bg-bg-card md:bg-transparent border border-border-base md:border-0 shadow-ds-xl md:shadow-none`}
        >
          {NAV_LINKS.map((link) => {
            const id = link.href.slice(1);
            const isActive = active === id;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative flex md:inline-flex items-center justify-between md:justify-center min-h-[var(--target-size)] px-3.5 py-2 md:py-1.5 rounded-lg text-sm transition-colors duration-200 ${
                    isActive
                      ? 'text-fg-base font-semibold bg-bg-teal-soft md:bg-transparent'
                      : 'text-fg-secondary font-medium hover:text-fg-base hover:bg-bg-subtle md:hover:bg-transparent'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-fg-accent md:hidden"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className={`hidden md:block absolute left-3.5 right-3.5 bottom-1.5 border-b-2 border-fg-accent transition-opacity duration-200 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right actions: Sun/Moon theme toggle pill + mobile menu trigger */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          <button
            type="button"
            popoverTarget={usePopoverAttr ? 'site-menu' : undefined}
            popoverTargetAction={usePopoverAttr ? 'toggle' : undefined}
            onClick={handleFallbackToggle}
            aria-controls="site-menu"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="menu-toggle-btn md:hidden inline-flex items-center justify-center size-[var(--target-size)] rounded-xl bg-bg-subtle border border-border-base text-fg-base hover:bg-bg-muted hover:border-border-strong transition-colors duration-200 cursor-pointer"
          >
            {mobileOpen ? (
              <X size={18} aria-hidden="true" />
            ) : (
              <Menu size={18} aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      <div aria-hidden="true" className="scroll-progress-bar" />
    </header>
  );
}
