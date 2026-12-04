import {
  Bot,
  Cloud,
  Compass,
  Cpu,
  Database,
  GitBranch,
  Layout,
  Server,
  ShieldCheck,
  Smartphone,
  Workflow,
} from 'lucide-react';
import { SectionWrapper } from '@/src/presentation/components/ui/SectionWrapper';
import { SectionTitle } from '@/src/presentation/components/ui/SectionTitle';
import type { Skill, SkillLevel } from '@/src/domain/entities/Skill';

function ReactNativeGlyph() {
  return (
    <svg width="38" height="38" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <circle cx="20" cy="20" r="3.2" fill="currentColor" />
      <ellipse cx="20" cy="20" rx="15" ry="6.2" stroke="currentColor" strokeWidth="2.1" />
      <ellipse
        cx="20"
        cy="20"
        rx="15"
        ry="6.2"
        stroke="currentColor"
        strokeWidth="2.1"
        transform="rotate(60 20 20)"
      />
      <ellipse
        cx="20"
        cy="20"
        rx="15"
        ry="6.2"
        stroke="currentColor"
        strokeWidth="2.1"
        transform="rotate(120 20 20)"
      />
    </svg>
  );
}

function TypeScriptGlyph() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex items-center justify-center size-10 rounded-xl bg-navy-600 text-white font-mono text-base font-bold tracking-tight"
    >
      TS
    </span>
  );
}

function NodeGlyph() {
  return (
    <svg width="36" height="36" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path
        d="M20 5L33 12.5V27.5L20 35L7 27.5V12.5L20 5Z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <text
        x="20"
        y="24"
        textAnchor="middle"
        fill="currentColor"
        fontSize="11"
        fontWeight="700"
        fontFamily="var(--font-mono), monospace"
      >
        JS
      </text>
    </svg>
  );
}

function AiEngineeringGlyph() {
  return (
    <svg width="36" height="36" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <circle cx="20" cy="20" r="4.2" fill="currentColor" />
      <circle cx="9" cy="11" r="2.6" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="31" cy="11" r="2.6" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="9" cy="29" r="2.6" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="31" cy="29" r="2.6" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="M11.2 12.8L16.8 17.4M28.8 12.8L23.2 17.4M11.2 27.2L16.8 22.6M28.8 27.2L23.2 22.6"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

const CORE_SHOWCASE = [
  {
    name: 'React Native & Expo',
    role: 'Mobile Core & EAS',
    percent: 96,
    tone: 'teal' as const,
    Glyph: ReactNativeGlyph,
  },
  {
    name: 'TypeScript',
    role: 'Linguagem Principal',
    percent: 96,
    tone: 'navy' as const,
    Glyph: TypeScriptGlyph,
  },
  {
    name: 'Node.js & NestJS',
    role: 'Backend & BFF',
    percent: 94,
    tone: 'navy' as const,
    Glyph: NodeGlyph,
  },
  {
    name: 'AI Engineering',
    role: 'Agentes, RAG, MCP & Harness',
    percent: 93,
    tone: 'teal' as const,
    Glyph: AiEngineeringGlyph,
  },
] as const;

const AI_TRACKS = [
  {
    badge: 'Desenvolvimento de IA',
    title: 'Sistemas inteligentes em produção',
    description:
      'Arquitetura de aplicações com agentes autônomos, pipelines RAG, servidores MCP, tool calling, context engineering e avaliação contínua (evals).',
    Icon: Cpu,
    tone: 'teal' as const,
  },
  {
    badge: 'Desenvolvimento com IA',
    title: 'Engenharia AI-First no dia a dia',
    description:
      'Construção de Agent Harness, Skills reutilizáveis, subagentes especializados, Second Brain estruturado e Spec-Driven AI Workflows para escalar entregas com qualidade.',
    Icon: Workflow,
    tone: 'navy' as const,
  },
] as const;

const LEVEL_LABEL: Record<SkillLevel, string> = {
  expert: 'Expert',
  advanced: 'Avançado',
  intermediate: 'Intermediário',
};

const LEVEL_CHIP_CLASSES: Record<SkillLevel, string> = {
  expert: 'bg-bg-primary border-bg-primary text-white font-semibold shadow-ds-xs',
  advanced: 'bg-bg-subtle border-border-base text-fg-base font-medium',
  intermediate: 'bg-bg-card border-dashed border-border-strong text-fg-secondary font-normal',
};

type GridCategory = Exclude<Skill['category'], 'ai'>;

const CATEGORY_META: Record<
  GridCategory,
  {
    label: string;
    tone: 'navy' | 'teal';
    Icon: typeof Smartphone;
  }
> = {
  mobile: {
    label: 'Mobile',
    tone: 'teal',
    Icon: Smartphone,
  },
  frontend: {
    label: 'Front-end',
    tone: 'navy',
    Icon: Layout,
  },
  backend: {
    label: 'Back-end',
    tone: 'navy',
    Icon: Server,
  },
  architecture: {
    label: 'Arquitetura & Práticas',
    tone: 'teal',
    Icon: Compass,
  },
  cloud: {
    label: 'Cloud & Plataformas',
    tone: 'navy',
    Icon: Cloud,
  },
  tools: {
    label: 'Testes, Telemetria & Lojas',
    tone: 'teal',
    Icon: ShieldCheck,
  },
  cicd: {
    label: 'CI/CD & Deploy',
    tone: 'teal',
    Icon: GitBranch,
  },
  legacy: {
    label: 'Base ERP & Legado',
    tone: 'navy',
    Icon: Database,
  },
};

const CATEGORY_ORDER: GridCategory[] = [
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
  const aiSkills = skills.filter((s) => s.category === 'ai');
  const populatedCategories = CATEGORY_ORDER.map((cat) => ({
    cat,
    items: skills.filter((s) => s.category === cat),
  })).filter(({ items }) => items.length > 0);

  return (
    <SectionWrapper id="skills" surface="base" spacing="default">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <SectionTitle
          index="02"
          eyebrow="Stack"
          title="Tecnologias com que trabalho"
          subtitle="Ferramentas adotadas diariamente em produção para projetar, testar e escalar produtos digitais e fluxos de IA."
        />

        <div
          className="flex flex-wrap items-center gap-2.5 text-xs shrink-0"
          aria-label="Legenda de proficiência"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-bg-primary text-white font-semibold shadow-ds-xs">
            <span className="size-1.5 rounded-full bg-teal-300" aria-hidden="true" />
            <span>Core / Expert</span>
          </span>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-bg-card border border-border-base text-fg-secondary font-medium">
            <span>Avançado</span>
          </span>
        </div>
      </div>

      {/* Signature 4 Core Technology Cards with visual marks & proficiency bars */}
      <ul
        aria-label="Principais tecnologias"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6"
      >
        {CORE_SHOWCASE.map(({ name, role, percent, tone, Glyph }) => (
          <li
            key={name}
            className="ds-card-interactive rounded-2xl border border-border-base bg-bg-card p-5 sm:p-6 shadow-ds-xs hover:shadow-ds-lg hover:border-border-teal-soft flex flex-col items-center text-center"
          >
            <div
              className={`size-16 rounded-2xl flex items-center justify-center mb-4 ${
                tone === 'teal'
                  ? 'bg-bg-teal-soft text-fg-accent border border-border-teal-soft'
                  : 'bg-bg-navy-soft text-fg-navy-soft border border-border-navy-soft'
              }`}
            >
              <Glyph />
            </div>

            <h3 className="text-sm sm:text-base font-bold text-fg-base tracking-[-0.015em]">
              {name}
            </h3>
            <p className="mt-1 text-xs text-fg-muted font-medium">{role}</p>

            {/* Desenvolve Tech flat proficiency bar */}
            <div
              className="mt-auto pt-5 w-full"
              role="img"
              aria-label={`Proficiência em ${name}: nível especialista`}
            >
              <div className="w-full h-1.5 rounded-full bg-bg-muted overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    tone === 'teal' ? 'bg-teal-500' : 'bg-navy-500'
                  }`}
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          </li>
        ))}
      </ul>

      {/* Complete Ecosystem Uniform 2-Column Aligned Matrix */}
      <div className="rounded-2xl border border-border-base bg-border-base grid grid-cols-1 md:grid-cols-2 gap-px overflow-hidden shadow-ds-xs">
        {/* Full-width AI Engineering header row (keeps the 8 categories below symmetrically aligned 2x4) */}
        {aiSkills.length > 0 && (
          <div className="md:col-span-2 bg-bg-card p-5 sm:p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  aria-hidden="true"
                  className="size-8 rounded-lg inline-flex items-center justify-center shrink-0 bg-bg-teal-soft text-fg-teal-soft border border-border-teal-soft"
                >
                  <Bot size={16} />
                </span>
                <div className="flex items-baseline gap-2 min-w-0">
                  <span className="font-mono text-xs font-medium text-fg-accent tabular-nums shrink-0">
                    01
                  </span>
                  <h3 className="text-sm font-bold text-fg-base tracking-[-0.01em] truncate">
                    Engenharia de &amp; com IA
                  </h3>
                </div>
              </div>
              <span className="font-mono text-[11px] text-fg-muted tabular-nums shrink-0">
                {aiSkills.length}
              </span>
            </div>

            {/* Two-column AI breakdown aligned with the 50/50 matrix below */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {AI_TRACKS.map(({ badge, title, description, Icon, tone }) => (
                <div
                  key={badge}
                  className="rounded-xl border border-border-base bg-bg-subtle p-4 flex items-start gap-3.5"
                >
                  <span
                    aria-hidden="true"
                    className={`size-9 rounded-lg inline-flex items-center justify-center shrink-0 mt-0.5 ${
                      tone === 'teal'
                        ? 'bg-bg-teal-soft text-fg-teal-soft border border-border-teal-soft'
                        : 'bg-bg-navy-soft text-fg-navy-soft border border-border-navy-soft'
                    }`}
                  >
                    <Icon size={16} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-fg-accent">
                      {badge}
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-fg-base leading-snug">
                      {title}
                    </p>
                    <p className="mt-1.5 text-xs sm:text-[13px] text-fg-secondary leading-relaxed">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <ul className="flex flex-wrap gap-2" aria-label="Competências em Engenharia de IA">
              {aiSkills.map((skill) => (
                <li
                  key={skill.name}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs sm:text-[13px] ${LEVEL_CHIP_CLASSES[skill.level]}`}
                >
                  {skill.level === 'expert' && (
                    <span
                      className="size-1.5 rounded-full bg-teal-300 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <span>{skill.name}</span>
                  <span className="sr-only"> ({LEVEL_LABEL[skill.level]})</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Symmetrical 2x4 Grid of Core Software Engineering Categories */}
        {populatedCategories.map(({ cat, items }, index) => {
          const meta = CATEGORY_META[cat];
          const Icon = meta.Icon;
          const displayIndex = aiSkills.length > 0 ? index + 2 : index + 1;

          return (
            <div
              key={cat}
              className="bg-bg-card p-5 sm:p-6 flex flex-col gap-3.5"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    aria-hidden="true"
                    className={`size-8 rounded-lg inline-flex items-center justify-center shrink-0 ${
                      meta.tone === 'teal'
                        ? 'bg-bg-teal-soft text-fg-teal-soft border border-border-teal-soft'
                        : 'bg-bg-navy-soft text-fg-navy-soft border border-border-navy-soft'
                    }`}
                  >
                    <Icon size={15} />
                  </span>
                  <div className="flex items-baseline gap-2 min-w-0">
                    <span className="font-mono text-xs font-medium text-fg-accent tabular-nums shrink-0">
                      {String(displayIndex).padStart(2, '0')}
                    </span>
                    <h3 className="text-sm font-bold text-fg-base tracking-[-0.01em] truncate">
                      {meta.label}
                    </h3>
                  </div>
                </div>
                <span className="font-mono text-[11px] text-fg-muted tabular-nums shrink-0">
                  {items.length}
                </span>
              </div>

              <ul className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <li
                    key={skill.name}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs sm:text-[13px] ${LEVEL_CHIP_CLASSES[skill.level]}`}
                  >
                    {skill.level === 'expert' && (
                      <span
                        className="size-1.5 rounded-full bg-teal-300 shrink-0"
                        aria-hidden="true"
                      />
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
