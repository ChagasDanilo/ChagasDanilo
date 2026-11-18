'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, ExternalLink, Mail, MapPin } from 'lucide-react';
import { useState, useRef, type KeyboardEvent } from 'react';
import {
  AndroidIcon,
  AppleIcon,
  GitHubIcon,
  LinkedInIcon,
} from '@/src/presentation/components/ui/icons';
import type { Profile } from '@/src/domain/entities/Profile';
import type { Project } from '@/src/domain/entities/Project';

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

type Props = {
  profile: Profile;
  projects: Project[];
};

export function HeroSection({ profile, projects }: Props) {
  const publishedApps = projects.filter((p) => Boolean(p.androidUrl || p.iosUrl));
  const [selectedIndex, setSelectedIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeApp = publishedApps[selectedIndex] ?? publishedApps[0];
  const leadBio = profile.bio.split('\n')[0];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = publishedApps.length;
    if (count === 0) return;

    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % count;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setSelectedIndex(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="top"
      className="relative min-h-dvh pt-24 pb-12 sm:pt-28 sm:pb-16 px-6 flex items-center overflow-clip"
    >
      {/* Slowly drifting aurora light behind the showcase artifact */}
      <div aria-hidden="true" className="hero-aurora absolute inset-0 pointer-events-none" />

      {/* Organic topographic contour lines, faded out toward the edges */}
      <div aria-hidden="true" className="hero-topography absolute inset-0 pointer-events-none" />

      <div className="relative z-10 max-w-5xl w-full mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1.06fr_0.94fr] gap-10 lg:gap-12 items-center">
          {/* Left column: Primary voice, value proposition, and actions */}
          <div className="flex flex-col items-start text-start">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              className="text-[clamp(2.5rem,1.45rem+4.1vw,4.25rem)] font-bold text-white leading-[1.03] tracking-[-0.03em]"
            >
              {profile.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06, ease: EASE_OUT_EXPO }}
              className="mt-3 text-lg sm:text-xl font-medium text-zinc-200 tracking-tight"
            >
              {profile.title} · {profile.subtitle}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12, ease: EASE_OUT_EXPO }}
              className="mt-6 text-base sm:text-lg text-zinc-300 max-w-[52ch] leading-relaxed"
            >
              {leadBio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18, ease: EASE_OUT_EXPO }}
              className="mt-8 flex items-center gap-2.5 flex-wrap"
            >
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 min-h-[var(--target-size)] px-6 py-2.5 rounded-full bg-violet-600 text-white text-sm font-medium hover:bg-violet-500 transition-colors duration-200 shadow-lg shadow-violet-950/60"
              >
                <span>Ver projetos</span>
                <ArrowDown size={15} aria-hidden="true" />
              </a>
              {profile.socialLinks.email && (
                <a
                  href={`mailto:${profile.socialLinks.email}`}
                  title="Email"
                  className="inline-flex items-center justify-center gap-2 size-[var(--target-size)] sm:size-auto sm:min-h-[var(--target-size)] sm:px-5 sm:py-2.5 rounded-full bg-white/[0.05] border border-white/15 text-zinc-100 text-sm font-medium hover:bg-white/[0.1] hover:border-violet-400/60 transition-colors duration-200"
                >
                  <Mail size={16} aria-hidden="true" />
                  <span className="sr-only sm:not-sr-only">Email</span>
                </a>
              )}
              <a
                href={profile.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn (abre em nova aba)"
                title="LinkedIn"
                className="inline-flex items-center justify-center size-[var(--target-size)] rounded-full bg-white/[0.05] border border-white/15 text-zinc-100 hover:bg-white/[0.1] hover:border-violet-400/60 transition-colors duration-200"
              >
                <LinkedInIcon size={17} />
              </a>
              <a
                href={profile.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub (abre em nova aba)"
                title="GitHub"
                className="inline-flex items-center justify-center size-[var(--target-size)] rounded-full bg-white/[0.05] border border-white/15 text-zinc-100 hover:bg-white/[0.1] hover:border-violet-400/60 transition-colors duration-200"
              >
                <GitHubIcon size={17} />
              </a>
            </motion.div>
          </div>

          {/* Right column: Interactive Published Apps Showcase */}
          {activeApp && (
            <motion.aside
              aria-label="Apps em produção publicados nas lojas"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: EASE_OUT_EXPO }}
              className="w-full rounded-2xl bg-[var(--color-surface)] border border-white/10 shadow-[0_24px_64px_-24px_rgba(0,0,0,0.85)] ring-1 ring-inset ring-white/[0.04] overflow-hidden"
            >
              {/* Profile & context header */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 px-5 py-3.5 border-b border-white/[0.07] bg-white/[0.02]">
                <div className="flex items-center gap-3 min-w-0">
                  <Image
                    src={profile.avatarUrl}
                    alt={profile.name}
                    width={40}
                    height={40}
                    priority
                    className="w-10 h-10 rounded-xl object-cover border border-white/15 shrink-0"
                  />
                  <div className="min-w-0">
                    <h2 className="text-sm font-semibold text-white">
                      Apps em produção
                    </h2>
                    <p className="text-xs text-zinc-400 flex items-center gap-1">
                      <MapPin size={11} className="text-violet-400 shrink-0" aria-hidden="true" />
                      <span>{profile.company} · {profile.location}</span>
                    </p>
                  </div>
                </div>
                <span className="shrink-0 whitespace-nowrap text-xs font-mono tabular-nums text-zinc-300 bg-white/[0.05] border border-white/10 px-2.5 py-1 rounded-md">
                  {publishedApps.length} apps nas lojas
                </span>
              </div>

              {/* Balanced intrinsic pill selector for published apps */}
              <div
                role="tablist"
                aria-label="Aplicativos publicados em produção"
                className="hero-tablist p-2.5 border-b border-white/[0.07] bg-[#0d0d10]"
              >
                {publishedApps.map((app, index) => {
                  const isSelected = index === selectedIndex;
                  return (
                    <button
                      key={app.id}
                      ref={(el) => {
                        tabRefs.current[index] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`hero-tab-${app.id}`}
                      aria-selected={isSelected}
                      aria-controls={`hero-panel-${app.id}`}
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => setSelectedIndex(index)}
                      onKeyDown={(e) => handleTabKeyDown(e, index)}
                      className={`relative shrink-0 min-h-[var(--target-size)] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                        isSelected
                          ? 'text-white'
                          : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.03]'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="hero-app-pill"
                          aria-hidden="true"
                          transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                          className="absolute inset-0 rounded-lg bg-white/[0.08] border border-violet-500/40"
                        />
                      )}
                      <span className="relative z-10 whitespace-nowrap">{app.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active app detail panel */}
              <div className="p-5 min-h-[12.5rem] flex flex-col justify-between">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeApp.id}
                    role="tabpanel"
                    id={`hero-panel-${activeApp.id}`}
                    aria-labelledby={`hero-tab-${activeApp.id}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                    className="flex flex-col flex-1"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="text-base font-semibold text-white tracking-tight">
                        {activeApp.name}
                      </h3>
                      <a
                        href="#projects"
                        aria-label={`Ver detalhes de ${activeApp.name} na seção de projetos`}
                        className="shrink-0 inline-flex items-center gap-1 min-h-[var(--target-size)] px-2 -my-1.5 -mr-2 rounded-lg text-xs font-medium text-violet-300 hover:text-violet-200 transition-colors"
                      >
                        <span>Detalhes</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    </div>

                    <p className="text-sm text-zinc-300 leading-relaxed mb-4">
                      {activeApp.description}
                    </p>

                    <ul
                      className="flex flex-wrap gap-1.5 mb-4"
                      aria-label={`Tecnologias de ${activeApp.name}`}
                    >
                      {activeApp.techStack.map((tech) => (
                        <li
                          key={tech}
                          className="text-xs px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] text-zinc-300"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex flex-wrap gap-2">
                      {activeApp.androidUrl && (
                        <a
                          href={activeApp.androidUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 min-h-[var(--target-size)] px-3 py-1.5 rounded-lg bg-[#3ddc84]/10 border border-[#3ddc84]/25 text-[#4ade80] text-xs font-medium hover:bg-[#3ddc84]/20 transition-colors"
                        >
                          <AndroidIcon size={13} />
                          <span>Google Play</span>
                          <span className="sr-only"> de {activeApp.name}</span>
                        </a>
                      )}
                      {activeApp.iosUrl && (
                        <a
                          href={activeApp.iosUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 min-h-[var(--target-size)] px-3 py-1.5 rounded-lg bg-white/[0.06] border border-white/15 text-zinc-100 text-xs font-medium hover:bg-white/[0.12] transition-colors"
                        >
                          <AppleIcon size={13} />
                          <span>App Store</span>
                          <span className="sr-only"> de {activeApp.name}</span>
                        </a>
                      )}
                      {activeApp.url && activeApp.url !== activeApp.repoUrl && (
                        <a
                          href={activeApp.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 min-h-[var(--target-size)] px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/10 text-zinc-200 text-xs font-medium hover:text-white hover:border-white/25 transition-colors"
                        >
                          <ExternalLink size={13} aria-hidden="true" />
                          <span>Web</span>
                          <span className="sr-only"> de {activeApp.name}</span>
                        </a>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Grounded production engineering footer inside card */}
              <ul className="px-5 py-3 border-t border-white/[0.07] bg-[#0d0d10] flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-zinc-400 tabular-nums">
                {profile.highlights.map((highlight) => (
                  <li key={highlight} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <span aria-hidden="true" className="size-1 rounded-full bg-violet-400/80" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </motion.aside>
          )}
        </div>
      </div>
    </section>
  );
}
