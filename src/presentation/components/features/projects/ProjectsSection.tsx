import { ExternalLink } from 'lucide-react';
import { AndroidIcon, AppleIcon, GitHubIcon } from '@/src/presentation/components/ui/icons';
import { SectionWrapper } from '@/src/presentation/components/ui/SectionWrapper';
import { SectionTitle } from '@/src/presentation/components/ui/SectionTitle';
import type { Project } from '@/src/domain/entities/Project';

type ProjectCardProps = {
  project: Project;
  variant?: 'lead' | 'store' | 'secondary' | 'compact';
  internalNote?: string;
};

function ProjectLinks({ project }: { project: Project }) {
  const showWebUrl = Boolean(project.url && project.url !== project.repoUrl);

  return (
    <>
      {project.repoUrl && (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 min-h-[var(--target-size)] px-3.5 py-1.5 rounded-lg bg-white/[0.05] border border-white/10 text-zinc-200 text-xs font-medium hover:text-white hover:border-white/25 transition-colors"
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
          className="inline-flex items-center gap-1.5 min-h-[var(--target-size)] px-3.5 py-1.5 rounded-lg bg-white/[0.05] border border-white/10 text-zinc-200 text-xs font-medium hover:text-white hover:border-white/25 transition-colors"
        >
          <ExternalLink size={13} aria-hidden="true" />
          <span>Web</span>
          <span className="sr-only"> de {project.name}</span>
        </a>
      )}
      {project.androidUrl && (
        <a
          href={project.androidUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 min-h-[var(--target-size)] px-3.5 py-1.5 rounded-lg bg-[#3ddc84]/10 border border-[#3ddc84]/25 text-[#4ade80] text-xs font-medium hover:bg-[#3ddc84]/20 transition-colors"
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
          className="inline-flex items-center gap-1.5 min-h-[var(--target-size)] px-3.5 py-1.5 rounded-lg bg-white/[0.06] border border-white/15 text-zinc-100 text-xs font-medium hover:bg-white/[0.12] transition-colors"
        >
          <AppleIcon size={13} />
          <span>App Store</span>
          <span className="sr-only"> de {project.name}</span>
        </a>
      )}
    </>
  );
}

function ProjectCard({ project, variant = 'store', internalNote }: ProjectCardProps) {
  const showWebUrl = Boolean(project.url && project.url !== project.repoUrl);
  const hasLinks = Boolean(project.repoUrl || showWebUrl || project.androidUrl || project.iosUrl);
  const isSubgrid = variant === 'store';
  const isCompact = variant === 'compact';

  return (
    <article
      className={`group flex flex-col rounded-2xl border transition-colors duration-200 ${
        variant === 'lead'
          ? 'md:col-span-2 bg-[var(--color-surface-card)] border-white/15 p-6 sm:p-7 hover:border-violet-500/50'
          : isCompact
            ? 'bg-white/[0.02] border-white/[0.08] p-5 hover:border-white/20'
            : variant === 'secondary'
              ? 'bg-[var(--color-surface-card)]/70 border-white/10 p-5 hover:border-violet-500/35'
              : 'projects-subgrid-card bg-[var(--color-surface-card)] border-white/10 p-6 hover:border-violet-500/45'
      }`}
    >
      <h3
        className={`font-semibold text-white tracking-tight ${
          variant === 'lead'
            ? 'text-xl mb-2'
            : isSubgrid
              ? 'text-lg mb-2 md:mb-0'
              : 'text-base mb-2'
        }`}
      >
        {project.name}
      </h3>

      <p
        className={`text-zinc-300 text-sm leading-relaxed flex-1 ${
          variant === 'lead' ? 'max-w-[65ch] mb-5' : isSubgrid ? 'mb-5 md:mb-0 md:flex-none' : 'mb-4'
        }`}
      >
        {project.description}
      </p>

      <ul
        className={`flex flex-wrap gap-1.5 content-start ${
          hasLinks || internalNote ? (isSubgrid ? 'mb-4 md:mb-0' : 'mb-4') : ''
        }`}
        aria-label={`Tecnologias de ${project.name}`}
      >
        {project.techStack.map((tech) => (
          <li
            key={tech}
            className="text-xs px-2.5 py-0.5 rounded-md bg-white/[0.04] text-zinc-300 border border-white/[0.08]"
          >
            {tech}
          </li>
        ))}
      </ul>

      {(hasLinks || internalNote) && (
        <div
          className={`flex flex-wrap items-center gap-2 pt-4 border-t border-white/[0.07] ${
            isSubgrid ? 'mt-auto md:mt-0 md:self-end' : 'mt-auto'
          }`}
        >
          {hasLinks ? (
            <ProjectLinks project={project} />
          ) : (
            <span className="inline-flex items-center min-h-[var(--target-size)] text-xs text-zinc-400">
              {internalNote}
            </span>
          )}
        </div>
      )}
    </article>
  );
}

type Props = {
  projects: Project[];
};

export function ProjectsSection({ projects }: Props) {
  const storeApps = projects.filter((p) => Boolean(p.androidUrl || p.iosUrl));
  const [leadApp, ...otherStoreApps] = storeApps;
  const webAndOpenSource = projects.filter((p) => p.featured && !p.androidUrl && !p.iosUrl);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <SectionWrapper id="projects" surface="elevated" spacing="default">
      <SectionTitle title="O que construí" />

      {leadApp && (
        <div>
          <h3 className="text-base font-semibold text-white mb-4">
            Aplicativos publicados
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <ProjectCard project={leadApp} variant="lead" />
            {otherStoreApps.map((project) => (
              <ProjectCard key={project.id} project={project} variant="store" />
            ))}
          </div>
        </div>
      )}

      {webAndOpenSource.length > 0 && (
        <div className="mt-12">
          <h3 className="text-base font-semibold text-white mb-4">
            Web &amp; Open Source
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {webAndOpenSource.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                variant="secondary"
                internalNote={
                  !project.repoUrl && !project.url ? 'Plataforma web interna' : undefined
                }
              />
            ))}
          </div>
        </div>
      )}

      {otherProjects.length > 0 && (
        <div className="mt-10">
          <h3 className="text-base font-semibold text-zinc-200 mb-4">
            Outros projetos
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {otherProjects.map((project) => (
              <ProjectCard key={project.id} project={project} variant="compact" />
            ))}
          </div>
        </div>
      )}
    </SectionWrapper>
  );
}
