import Image from 'next/image';
import { TechList } from '@/src/presentation/components/ui/TechList';
import { ProjectLinks } from '@/src/presentation/components/features/projects/ProjectLinks';
import type { Project } from '@/src/domain/entities/Project';

type Screen = { src: string; alt: string };

const SCREENS: Record<string, Screen[]> = {
  eolo: [
    { src: '/projetos/eolo-orcamento.png', alt: 'Tela de orçamento do Eolo' },
    { src: '/projetos/eolo-servico.png', alt: 'Tela de ordem de serviço do Eolo' },
    { src: '/projetos/eolo-financeiro.png', alt: 'Tela financeira do Eolo' },
  ],
  servelar: [{ src: '/projetos/servelar-inicio.png', alt: 'Tela inicial do ServeLar' }],
  orbiclub: [{ src: '/projetos/orbiclub-carteira.png', alt: 'Carteira de cartões do OrbiClub' }],
};

/** Own product with real app screens. The wide version fills the row. */
export function ProductPanel({ project, wide = false }: { project: Project; wide?: boolean }) {
  const screens = SCREENS[project.id] ?? [];

  return (
    <article
      className={`grid overflow-hidden rounded-2xl ${
        wide
          ? 'bg-bg-teal-soft md:col-span-2 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]'
          : 'bg-bg-navy-soft'
      }`}
    >
      <div className={`p-6 sm:p-9 ${wide ? 'md:self-center' : ''}`}>
        <h3 className="text-2xl font-extrabold tracking-[-0.025em] text-fg-base sm:text-3xl">
          {project.name}
        </h3>
        <p className="mt-3 max-w-[46ch] text-base leading-relaxed text-fg-secondary">
          {project.description}
        </p>
        <TechList
          items={project.techStack}
          label={`Tecnologias do ${project.name}`}
          className="mt-4 text-fg-secondary"
        />
        <ProjectLinks project={project} className="mt-3" />
      </div>

      <div
        className={`flex items-start justify-center gap-4 self-end overflow-hidden px-6 ${
          wide ? 'h-64 sm:h-80 md:h-[23rem] md:pt-10 md:pr-9 md:pl-0' : 'h-64 sm:h-80'
        }`}
      >
        {screens.map((screen, index) => (
          <Image
            key={screen.src}
            src={screen.src}
            alt={screen.alt}
            width={720}
            height={1564}
            sizes="16rem"
            className={`h-auto rounded-[1.75rem] border-[5px] border-navy-900 ${
              wide ? 'w-[46%] min-w-0 sm:w-[31%]' : 'w-56 sm:w-64'
            } ${index === 2 ? 'hidden sm:block' : ''} ${index === 1 ? 'mt-8' : ''}`}
          />
        ))}
      </div>
    </article>
  );
}
