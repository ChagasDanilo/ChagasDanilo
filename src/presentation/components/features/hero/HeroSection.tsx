import Image from 'next/image';
import { ArrowRight, Code2, Mail } from 'lucide-react';
import { Badge } from '@/src/presentation/components/ui/Badge';
import { GitHubIcon, LinkedInIcon } from '@/src/presentation/components/ui/icons';
import type { Profile } from '@/src/domain/entities/Profile';
import type { Project } from '@/src/domain/entities/Project';

type Props = {
  profile: Profile;
  projects: Project[];
};

export function HeroSection({ profile, projects }: Props) {
  const publishedAppsCount = projects.filter((p) => Boolean(p.androidUrl || p.iosUrl)).length;
  const leadBio = profile.bio.split('\n')[0].trim();
  const nameParts = profile.name.trim().split(/\s+/);
  const firstName = nameParts[0] ?? profile.name;
  const lastName = nameParts.slice(1).join(' ');

  return (
    <section
      id="top"
      className="relative bg-bg-base text-fg-base pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-x-clip"
    >
      {/* Flat geometric Desenvolve Tech architectural accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-40 w-[560px] h-[560px] rounded-full bg-bg-navy-soft opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-52 -left-32 w-[320px] h-[320px] rounded-full bg-bg-teal-soft opacity-60"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Personal split-tone display headline + CTAs + social bar */}
          <div className="lg:col-span-7 min-w-0 flex flex-col items-start text-start">
            <Badge variant="teal" dot mono>
              {`${profile.title} · ${profile.subtitle}`}
            </Badge>

            <h1 className="mt-6 text-[clamp(2.7rem,1.8rem+3.8vw,4.75rem)] font-extrabold leading-[1.03] tracking-[-0.035em] text-fg-base">
              <span>{firstName}</span>
              {lastName && (
                <>
                  {' '}
                  <span className="text-fg-accent">{lastName}</span>
                </>
              )}
            </h1>

            <p className="mt-3 text-lg sm:text-2xl font-bold tracking-[-0.015em] text-fg-base">
              React Native, Node.js &amp; Engenharia de IA
            </p>

            <p className="mt-5 text-[15px] sm:text-base text-fg-secondary max-w-[52ch] leading-relaxed">
              {leadBio}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-2.5 rounded-xl bg-bg-primary text-white text-sm font-semibold hover:bg-bg-primary-hover transition-colors duration-200 shadow-ds-brand"
              >
                <span>Ver Projetos</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-2.5 rounded-xl bg-bg-card border border-border-strong text-fg-base text-sm font-semibold hover:border-fg-accent hover:text-fg-accent transition-colors duration-200 shadow-ds-xs"
              >
                <span>Entrar em Contato</span>
              </a>
            </div>

            {/* Social icon row */}
            <div className="mt-7 flex items-center gap-3">
              <a
                href={profile.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub (abre em nova aba)"
                className="inline-flex items-center justify-center size-11 rounded-xl bg-bg-card border border-border-base text-fg-secondary hover:text-fg-accent hover:border-border-teal-soft shadow-ds-xs transition-colors duration-200"
              >
                <GitHubIcon size={18} />
              </a>
              <a
                href={profile.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn (abre em nova aba)"
                className="inline-flex items-center justify-center size-11 rounded-xl bg-bg-card border border-border-base text-fg-secondary hover:text-fg-accent hover:border-border-teal-soft shadow-ds-xs transition-colors duration-200"
              >
                <LinkedInIcon size={18} />
              </a>
              {profile.socialLinks.email && (
                <a
                  href={`mailto:${profile.socialLinks.email}`}
                  aria-label="Enviar email"
                  className="inline-flex items-center justify-center size-11 rounded-xl bg-bg-card border border-border-base text-fg-secondary hover:text-fg-accent hover:border-border-teal-soft shadow-ds-xs transition-colors duration-200"
                >
                  <Mail size={18} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Sculptural Portrait Showcase with Floating Stat & Code Badges */}
          <div className="lg:col-span-5 min-w-0 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[360px] px-4 py-5 sm:px-6">
              {/* Architectural concentric backing geometry */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 inset-y-2 rounded-[2.25rem] border border-border-teal-soft bg-bg-navy-soft -rotate-3"
              />

              {/* Framed Portrait Container */}
              <div className="relative aspect-[4/4.5] w-full overflow-hidden rounded-[2rem] border-2 border-border-strong bg-bg-card shadow-ds-xl">
                <Image
                  src={profile.avatarUrl}
                  alt={`Foto de ${profile.name}, ${profile.title}`}
                  width={420}
                  height={472}
                  priority
                  sizes="(max-width: 1023px) 340px, 360px"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Floating Top-Right Live Production Proof Pill */}
              <div className="absolute top-1 right-0 sm:-right-2 rounded-xl bg-bg-card/95 backdrop-blur-md border border-border-base px-3.5 py-2 shadow-ds-lg">
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full bg-teal-500 shrink-0"
                  />
                  <span className="text-xs font-bold text-fg-base tabular-nums">
                    {`${publishedAppsCount} apps nas lojas`}
                  </span>
                </div>
                <p className="mt-0.5 pl-4 font-mono text-[10px] font-medium text-fg-accent tabular-nums">
                  99%+ crash-free
                </p>
              </div>

              {/* Floating Bottom-Left Experience Stat Card (inspired by reference) */}
              <div className="absolute -bottom-1 left-0 sm:-left-3 rounded-2xl bg-bg-card/95 backdrop-blur-md border border-border-base px-4 py-3 shadow-ds-lg">
                <p className="text-2xl font-extrabold tracking-[-0.03em] leading-none text-fg-accent tabular-nums">
                  ~9 anos
                </p>
                <p className="mt-1 text-xs font-medium text-fg-secondary">
                  de Experiência
                </p>
              </div>

              {/* Floating Bottom-Right Code Emblem Tile (inspired by reference) */}
              <div
                aria-hidden="true"
                className="absolute bottom-3 right-0 sm:-right-2 size-14 rounded-2xl bg-bg-primary text-white shadow-ds-brand border border-white/15 flex items-center justify-center"
              >
                <Code2 size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* Clean grounding proof strip */}
        <ul
          aria-label="Indicadores de impacto em produção"
          className="mt-14 sm:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          {profile.highlights.map((highlight, idx) => (
            <li
              key={highlight}
              className="rounded-2xl border border-border-base bg-bg-card px-5 py-4 shadow-ds-xs flex items-center gap-3.5"
            >
              <span
                aria-hidden="true"
                className="font-mono text-xs font-semibold text-fg-accent bg-bg-teal-soft border border-border-teal-soft rounded-lg px-2.5 py-1 tabular-nums shrink-0"
              >
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="text-sm font-semibold text-fg-base tracking-[-0.01em] tabular-nums">
                {highlight}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
