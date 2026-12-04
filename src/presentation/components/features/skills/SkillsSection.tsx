import {
  Cloud,
  Compass,
  Database,
  GitBranch,
  Layout,
  Server,
  ShieldCheck,
  Smartphone,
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

function ExpoGlyph() {
  return (
    <svg width="36" height="36" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path
        d="M8.5 31.5L18.4 10.6C19.1 9.1 20.9 9.1 21.6 10.6L31.5 31.5"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 25.5C16.2 22.8 18.2 21.4 20 21.4C21.8 21.4 23.8 22.8 26 25.5"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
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

const CORE_SHOWCASE = [
  {
    name: 'React Native',
    role: 'Mobile Core',
    percent: 96,
    tone: 'teal' as const,
    Glyph: ReactNativeGlyph,
  },
  {
    name: 'Expo & EAS',
    role: 'Apps & Releases',
    percent: 95,
    tone: 'navy' as const,
    Glyph: ExpoGlyph,
  },
  {
    name: 'TypeScript',
    role: 'Linguagem',
    percent: 96,
    tone: 'navy' as const,
    Glyph: TypeScriptGlyph,
  },
  {
    name: 'Node.js',
    role: 'Backend & BFF',
    percent: 94,
    tone: 'teal' as const,
    Glyph: NodeGlyph,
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

const CATEGORY_META: Record<
  Skill['category'],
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
          subtitle="Ferramentas adotadas diariamente em produção para projetar, testar e escalar produtos digitais."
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
            className="ds-card-interactive rounded-2xl border border-border-base bg-bg-card p-6 shadow-ds-xs hover:shadow-ds-lg hover:border-border-teal-soft flex flex-col items-center text-center"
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

            <h3 className="text-base font-bold text-fg-base tracking-[-0.015em]">
              {name}
            </h3>
            <p className="mt-1 text-xs text-fg-muted font-medium">{role}</p>

            {/* Desenvolve Tech flat proficiency bar */}
            <div
              className="mt-5 w-full h-1.5 rounded-full bg-bg-muted overflow-hidden"
              role="img"
              aria-label={`Proficiência em ${name}: nível especialista`}
            >
              <div
                className={`h-full rounded-full ${
                  tone === 'teal' ? 'bg-teal-500' : 'bg-navy-500'
                }`}
                style={{ width: `${percent}%` }}
              />
            </div>
          </li>
        ))}
      </ul>

      {/* Complete Ecosystem Uniform 2-Column Aligned Matrix */}
      <div className="rounded-2xl border border-border-base bg-border-base grid grid-cols-1 md:grid-cols-2 gap-px overflow-hidden shadow-ds-xs">
        {populatedCategories.map(({ cat, items }, index) => {
          const meta = CATEGORY_META[cat];
          const Icon = meta.Icon;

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
                      {String(index + 1).padStart(2, '0')}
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
