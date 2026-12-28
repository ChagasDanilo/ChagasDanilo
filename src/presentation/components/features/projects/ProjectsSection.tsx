import { Section } from '@/src/presentation/components/ui/Section';
import { TechList } from '@/src/presentation/components/ui/TechList';
import { ProductPanel } from '@/src/presentation/components/features/projects/ProductPanel';
import { ProjectLinks } from '@/src/presentation/components/features/projects/ProjectLinks';
import type { Project } from '@/src/domain/entities/Project';

type ProjectListProps = {
  title: string;
  projects: Project[];
  /** Lists every technology once under the title instead of repeating it per project. */
  groupTechnologies?: boolean;
};

function ProjectList({ title, projects, groupTechnologies = false }: ProjectListProps) {
  const technologies = [...new Set(projects.flatMap((project) => project.techStack))];

  return (
    <div>
      <h3 className="text-xl font-bold tracking-[-0.015em] text-fg-base">{title}</h3>
      {groupTechnologies && (
        <TechList items={technologies} label={`Tecnologias: ${title}`} className="mt-3" />
      )}
      <ul className="mt-5 border-t border-border-base">
        {projects.map((project) => (
          <li key={project.id} className="border-b border-border-base py-5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h4 className="text-base font-bold text-fg-base">{project.name}</h4>
              {project.note && <span className="text-sm text-fg-muted">{project.note}</span>}
            </div>
            <p className="mt-1 text-[15px] leading-relaxed text-fg-secondary">
              {project.description}
            </p>
            {!groupTechnologies && (
              <TechList
                items={project.techStack}
                label={`Tecnologias de ${project.name}`}
                className="mt-2.5"
              />
            )}
            <ProjectLinks project={project} className="mt-1 -mb-2" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProjectsSection({ projects }: { projects: Project[] }) {
  const byCategory = (category: Project['category']) =>
    projects.filter((project) => project.category === category);

  return (
    <Section
      id="projetos"
      title="Projetos"
      surface="subtle"
      intro="Três produtos meus, que criei de ponta a ponta: app, API, web e publicação. Eles saem pela Desenvolve Tech, empresa que fundei."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {byCategory('product').map((project, index) => (
          <ProductPanel key={project.id} project={project} wide={index === 0} />
        ))}
      </div>

      <div className="mt-16 grid gap-x-14 gap-y-14 md:grid-cols-2">
        <ProjectList title="Na MoveEdu" projects={byCategory('employer')} groupTechnologies />
        <ProjectList title="Outros projetos" projects={byCategory('other')} />
      </div>
    </Section>
  );
}
