import { SectionWrapper } from '@/src/presentation/components/ui/SectionWrapper';
import { SectionTitle } from '@/src/presentation/components/ui/SectionTitle';
import type { Skill, SkillLevel } from '@/src/domain/entities/Skill';

const LEVEL_LABEL: Record<SkillLevel, string> = {
  expert: 'Expert',
  advanced: 'Avançado',
  intermediate: 'Intermediário',
};

const LEVEL_BADGE_CLASSES: Record<SkillLevel, string> = {
  expert: 'bg-violet-500/15 border-violet-500/45 text-violet-200 font-medium',
  advanced: 'bg-white/[0.04] border-white/10 text-zinc-200',
  intermediate: 'bg-transparent border-white/10 text-zinc-400',
};

const CATEGORY_LABEL: Record<Skill['category'], string> = {
  mobile: 'Mobile',
  frontend: 'Front-end',
  backend: 'Back-end',
  architecture: 'Arquitetura & Práticas',
  cloud: 'Cloud & Plataformas',
  tools: 'Testes, Telemetria & Lojas',
  cicd: 'CI/CD & Deploy',
  legacy: 'Base ERP & Legado',
};

const CATEGORY_ORDER: Skill['category'][] = [
  'mobile',
  'frontend',
  'backend',
  'architecture',
  'cloud',
  'tools',
  'cicd',
  'legacy',
];

type Props = {
  skills: Skill[];
};

export function SkillsSection({ skills }: Props) {
  const hasExpert = skills.some((s) => s.level === 'expert');
  const hasAdvanced = skills.some((s) => s.level === 'advanced');
  const hasIntermediate = skills.some((s) => s.level === 'intermediate');

  return (
    <SectionWrapper id="skills" surface="base" spacing="compact">
      <SectionTitle title="Stack & Tecnologias" />

      <div
        className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-400 mb-8"
        aria-label="Legenda de proficiência"
      >
        {hasExpert && (
          <span className="inline-flex items-center gap-2 text-violet-200">
            <span className="w-2 h-2 rounded-full bg-violet-400" aria-hidden="true" />
            Principais competências (Expert)
          </span>
        )}
        {hasAdvanced && (
          <span className="inline-flex items-center gap-2 text-zinc-200">
            <span className="w-2 h-2 rounded-full bg-zinc-400" aria-hidden="true" />
            Avançado
          </span>
        )}
        {hasIntermediate && (
          <span className="inline-flex items-center gap-2 text-zinc-400">
            <span className="w-2 h-2 rounded-full border border-zinc-500" aria-hidden="true" />
            Intermediário
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
        {CATEGORY_ORDER.map((cat) => {
          const categorySkills = skills.filter((s) => s.category === cat);
          if (categorySkills.length === 0) return null;

          return (
            <div key={cat} className="border-t border-white/[0.08] pt-5">
              <h3 className="text-sm font-semibold text-white tracking-tight mb-3.5">
                {CATEGORY_LABEL[cat]}
              </h3>

              <ul className="flex flex-wrap gap-2">
                {categorySkills.map((skill) => (
                  <li
                    key={skill.name}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm ${LEVEL_BADGE_CLASSES[skill.level]}`}
                  >
                    {skill.level === 'expert' && (
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0" aria-hidden="true" />
                    )}
                    <span>{skill.name}</span>
                    <span className="sr-only"> ({LEVEL_LABEL[skill.level]})</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
