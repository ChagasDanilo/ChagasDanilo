'use client';

import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/src/presentation/components/ui/Badge';
import { AndroidIcon, AppleIcon, GitHubIcon } from '@/src/presentation/components/ui/icons';
import { SectionWrapper } from '@/src/presentation/components/ui/SectionWrapper';
import { SectionTitle } from '@/src/presentation/components/ui/SectionTitle';
import { ProjectPreview } from '@/src/presentation/components/features/projects/ProjectPreview';
import type { Project } from '@/src/domain/entities/Project';

type FilterId = 'all' | 'apps' | 'web';

const APP_CATEGORY: Record<string, string> = {
  'moveedu-conecta': 'Gestão de Franquias',
  'ensina-mais': 'Educação · Famílias',
  'prepara-ia': 'Ensino & IA',
  microlins: 'Portal do Aluno',
  servelar: 'Serviços em Campo',
};

type Props = {
  projects: Project[];
};

function StoreActionLinks({ project }: { project: Project }) {
  const showWebUrl = Boolean(project.url && project.url !== project.repoUrl);

  return (
    <>
      {project.androidUrl && (
        <a
          href={project.androidUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-lg bg-bg-teal-soft border border-border-teal-soft text-fg-teal-soft text-xs font-semibold hover:opacity-90 transition-opacity duration-200"
        >
          <AndroidIcon size={13} />
          <span>Google Play</span>
          <span className="sr-only"> de {project.name}</span>
        </a>
      )}
      {project.iosUrl && (
        <a
          href={project.iosUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-lg bg-bg-navy-soft border border-border-navy-soft text-fg-navy-soft text-xs font-semibold hover:opacity-90 transition-opacity duration-200"
        >
          <AppleIcon size={13} />
          <span>App Store</span>
          <span className="sr-only"> de {project.name}</span>
        </a>
      )}
      {showWebUrl && (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-lg bg-bg-subtle border border-border-base text-fg-base text-xs font-semibold hover:border-fg-accent hover:text-fg-accent transition-colors duration-200"
        >
          <ExternalLink size={13} aria-hidden="true" />
          <span>Web</span>
          <span className="sr-only"> de {project.name}</span>
        </a>
      )}
    </>
  );
}

function FeaturedAppCard({ project, index }: { project: Project; index: number }) {
  const primaryLink = project.iosUrl ?? project.androidUrl ?? project.url;

  return (
    <article className="ds-card-interactive group rounded-2xl border border-border-base bg-bg-card shadow-ds-xs hover:shadow-ds-lg hover:border-border-teal-soft overflow-hidden flex flex-col">
      {/* Visual UI Preview Stage */}
      <div className="relative border-b border-border-subtle overflow-hidden">
        <ProjectPreview projectId={project.id} />
        {primaryLink && (
          <a
            href={primaryLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Abrir ${project.name} na loja oficial (abre em nova aba)`}
            className="absolute top-3 right-3 z-20 size-10 rounded-xl bg-navy-900/80 backdrop-blur-sm border border-white/25 text-white inline-flex items-center justify-center hover:bg-teal-600 hover:border-teal-400 transition-colors cursor-pointer shadow-ds-sm"
          >
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        )}
      </div>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <h4 className="text-base sm:text-lg font-bold text-fg-base tracking-[-0.015em] leading-snug">
              {project.name}
            </h4>
            <p className="font-mono text-[11px] font-medium text-fg-accent mt-0.5">
              {APP_CATEGORY[project.id] ?? 'Aplicativo Mobile'}
            </p>
          </div>
          <span className="font-mono text-xs font-medium text-fg-muted tabular-nums shrink-0 mt-0.5">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <p className="text-sm text-fg-secondary leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        <ul
          className="flex flex-wrap gap-1.5 mb-4"
          aria-label={`Tecnologias de ${project.name}`}
        >
          {project.techStack.map((tech) => (
            <li
              key={tech}
              className="font-mono text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-bg-subtle border border-border-base text-fg-secondary"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center gap-2 mt-auto">
          <StoreActionLinks project={project} />
        </div>
      </div>
    </article>
  );
}

function getIndexClassification(project: Project): {
  label: string;
  variant: 'navy' | 'teal' | 'neutral';
} {
  if (project.repoUrl) {
    return { label: 'Open Source', variant: 'teal' };
  }
  if (project.featured) {
    return { label: 'Plataforma interna', variant: 'navy' };
  }
  return { label: 'Institucional', variant: 'neutral' };
}

export function ProjectsSection({ projects }: Props) {
  const [filter, setFilter] = useState<FilterId>('all');

  const storeApps = projects.filter((p) => Boolean(p.androidUrl || p.iosUrl));
  const topApps = storeApps.slice(0, 3);
  const secondaryApps = storeApps.slice(3);
  const indexedProjects = projects.filter((p) => !p.androidUrl && !p.iosUrl);

  const showApps = filter === 'all' || filter === 'apps';
  const showIndexed = filter === 'all' || filter === 'web';

  const filters: Array<{ id: FilterId; label: string; count: number }> = [
    { id: 'all', label: 'Todos', count: projects.length },
    { id: 'apps', label: 'Apps nas lojas', count: storeApps.length },
    { id: 'web', label: 'Web & código', count: indexedProjects.length },
  ];

  return (
    <SectionWrapper id="projects" surface="subtle" spacing="default">
      {/* Split editorial header with interactive filter */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <SectionTitle
          index="03"
          eyebrow="Projetos"
          title="Projetos em destaque"
          subtitle="Aplicativos publicados nas lojas oficiais com dezenas de milhares de usuários, plataformas web e open source."
        />

        <div
          role="group"
          aria-label="Filtrar projetos por categoria"
          className="self-start lg:self-auto inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-bg-card border border-border-base shrink-0 shadow-ds-xs"
        >
          {filters.map((item) => {
            const isSelected = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setFilter(item.id)}
                className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-bg-primary text-white shadow-ds-xs'
                    : 'text-fg-secondary hover:text-fg-base hover:bg-bg-subtle'
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isSelected ? 'text-teal-200' : 'text-fg-muted'
                  }`}
                >
                  {item.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Published Mobile Apps with bespoke UI Preview Stages */}
      {showApps && storeApps.length > 0 && (
        <div>
          <h3 className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-fg-muted mb-4">
            Aplicativos publicados nas lojas
          </h3>

          {/* Top 3-column Featured Visual Showcase (matching reference rhythm) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {topApps.map((project, index) => (
              <FeaturedAppCard key={project.id} project={project} index={index} />
            ))}
          </div>

          {/* Remaining 2 store apps balanced evenly in a 2-column showcase */}
          {secondaryApps.length > 0 && (
            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
              {secondaryApps.map((project, index) => (
                <FeaturedAppCard
                  key={project.id}
                  project={project}
                  index={topApps.length + index}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Web, Open Source & Institutional — Architectural Index Ledger */}
      {showIndexed && indexedProjects.length > 0 && (
        <div className={showApps ? 'mt-14' : ''}>
          <div className="flex items-center justify-between gap-4 mb-4">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-fg-muted">
              Web, Open Source &amp; Institucionais
            </h3>
            <span className="font-mono text-xs text-fg-muted tabular-nums">
              {`${indexedProjects.length} registros`}
            </span>
          </div>

          <ul className="rounded-2xl border border-border-base bg-bg-card divide-y divide-border-subtle shadow-ds-xs overflow-hidden">
            {indexedProjects.map((project, idx) => {
              const classification = getIndexClassification(project);
              const showWebUrl = Boolean(project.url && project.url !== project.repoUrl);
              const hasPublicLinks = Boolean(project.repoUrl || showWebUrl);

              return (
                <li
                  key={project.id}
                  className="grid grid-cols-1 lg:grid-cols-[240px_1fr_auto] gap-3.5 lg:gap-6 items-start lg:items-center p-5 border-l-[3px] border-l-transparent hover:border-l-teal-500 hover:bg-bg-subtle transition-colors duration-200"
                >
                  <div className="flex items-start gap-3">
                    <span className="font-mono text-xs font-medium text-fg-accent tabular-nums mt-0.5 shrink-0">
                      {String(storeApps.length + idx + 1).padStart(2, '0')}
                    </span>
                    <div className="flex flex-col items-start gap-1.5 min-w-0">
                      <h4 className="text-[15px] font-bold text-fg-base tracking-[-0.01em]">
                        {project.name}
                      </h4>
                      <Badge variant={classification.variant} size="sm">
                        {classification.label}
                      </Badge>
                    </div>
                  </div>

                  <div className="min-w-0 space-y-2.5 pl-7 lg:pl-0">
                    <p className="text-sm text-fg-secondary leading-relaxed max-w-[60ch]">
                      {project.description}
                    </p>
                    <ul
                      className="flex flex-wrap gap-1.5"
                      aria-label={`Tecnologias de ${project.name}`}
                    >
                      {project.techStack.map((tech) => (
                        <li
                          key={tech}
                          className="font-mono text-[11px] font-medium px-2 py-0.5 rounded-md bg-bg-subtle border border-border-base text-fg-secondary"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pl-7 lg:pl-0 flex flex-wrap items-center gap-2 lg:justify-end shrink-0">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg bg-bg-subtle border border-border-base text-fg-base text-xs font-semibold hover:border-fg-accent hover:text-fg-accent transition-colors duration-200"
                      >
                        <GitHubIcon size={13} />
                        <span>GitHub</span>
                        <span className="sr-only"> de {project.name}</span>
                      </a>
                    )}
                    {showWebUrl && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg bg-bg-navy-soft border border-border-navy-soft text-fg-navy-soft text-xs font-semibold hover:opacity-90 transition-opacity duration-200"
                      >
                        <span>Visitar</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                        <span className="sr-only"> {project.name}</span>
                      </a>
                    )}
                    {!hasPublicLinks && (
                      <span className="font-mono text-xs text-fg-muted px-2 py-1">
                        {project.featured ? 'Acesso interno' : 'Projeto fechado'}
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </SectionWrapper>
  );
}
