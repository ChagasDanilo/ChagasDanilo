'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useState, useEffect, useRef, useSyncExternalStore } from 'react';
import { Logo } from '@/src/presentation/components/ui/Logo';

const LINKS = [
  { href: '#about', label: 'Sobre' },
  { href: '#experience', label: 'Experiência' },
  { href: '#projects', label: 'Projetos' },
  { href: '#skills', label: 'Skills' },
  { href: '#certificates', label: 'Formação' },
  { href: '#contact', label: 'Contato' },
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

// Popover support never changes at runtime, so there is nothing to subscribe to.
function subscribeNever() {
  return () => {};
}

function getPopoverSupported() {
  return Object.hasOwn(HTMLElement.prototype, 'popover');
}

export function Navbar() {
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 80], [0, 1]);
  const [active, setActive] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const isWide = useSyncExternalStore(subscribeWide, getIsWide, () => false);
  const popoverSupported = useSyncExternalStore(subscribeNever, getPopoverSupported, () => true);
  const menuRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const updateActive = () => {
      const sections = LINKS.map((l) => l.href.slice(1));
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;

      if (atBottom) {
        setActive(sections[sections.length - 1]);
        return;
      }

      const threshold = window.scrollY + 140;
      let current = '';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= threshold) {
          current = id;
        }
      }
      setActive(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('hashchange', updateActive);
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('hashchange', updateActive);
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
    <header className="fixed top-0 left-0 right-0 z-50 pt-[env(safe-area-inset-top,0px)]">
      <motion.div
        className="absolute inset-0 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/[0.07] pointer-events-none"
        style={{ opacity: bgOpacity }}
        aria-hidden="true"
      />
      <nav
        aria-label="Navegação principal"
        className="relative max-w-5xl mx-auto px-6 h-16 flex items-center justify-between gap-4"
      >
        <a
          href="#top"
          aria-label="Danilo Chagas, voltar ao início"
          className="inline-flex items-center min-h-[var(--target-size)] min-w-[var(--target-size)] px-1.5 -ml-1.5 rounded-lg"
        >
          <Logo />
        </a>

        <button
          type="button"
          popoverTarget={usePopoverAttr ? 'site-menu' : undefined}
          popoverTargetAction={usePopoverAttr ? 'toggle' : undefined}
          onClick={handleFallbackToggle}
          aria-controls="site-menu"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          className="menu-toggle-btn md:hidden inline-flex items-center gap-2 min-h-[var(--target-size)] min-w-[var(--target-size)] px-3 rounded-lg bg-white/[0.04] border border-white/15 text-zinc-200 text-sm font-medium hover:bg-white/[0.08] hover:border-white/25 transition-colors cursor-pointer"
        >
          {mobileOpen ? (
            <X size={16} aria-hidden="true" />
          ) : (
            <Menu size={16} aria-hidden="true" />
          )}
          <span>Menu</span>
        </button>

        <ul
          ref={menuRef}
          id="site-menu"
          popover={usePopoverAttr ? 'auto' : undefined}
          className={`site-menu ${
            !popoverSupported && !isWide && !mobileOpen
              ? 'hidden md:flex'
              : !popoverSupported && !isWide && mobileOpen
                ? 'fixed top-[calc(4.5rem+env(safe-area-inset-top,0px))] right-6 left-6 flex flex-col'
                : 'flex-col'
          } md:flex-row md:static md:flex md:items-center md:gap-1 p-2 md:p-0 rounded-2xl md:rounded-none bg-[#16161a] md:bg-transparent border border-white/15 md:border-0 shadow-2xl md:shadow-none`}
        >
          {LINKS.map((link) => {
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
                      ? 'text-white font-medium bg-violet-500/15 md:bg-transparent'
                      : 'text-zinc-400 hover:text-white hover:bg-white/[0.05] md:hover:bg-transparent'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-violet-400 md:hidden"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className={`hidden md:block absolute left-3.5 right-3.5 -bottom-0.5 h-0.5 rounded-full bg-violet-400 transition-opacity duration-200 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
