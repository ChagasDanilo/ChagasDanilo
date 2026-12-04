import {
  Activity,
  ArrowDown,
  ArrowUpRight,
  Bot,
  Building2,
  Mail,
  MapPin,
  Server,
  Smartphone,
  User,
} from 'lucide-react';
import { SectionWrapper } from '@/src/presentation/components/ui/SectionWrapper';
import { SectionTitle } from '@/src/presentation/components/ui/SectionTitle';
import type { Profile } from '@/src/domain/entities/Profile';

const ENGINEERING_PILLARS = [
  {
    index: '01',
    title: 'Mobile em escala',
    summary:
      'Arquitetura, evolução e publicação de aplicativos React Native e Expo atendendo dezenas de milhares de usuários.',
    Icon: Smartphone,
    tone: 'teal' as const,
  },
  {
    index: '02',
    title: 'Backend BFF & domínio',
    summary:
      'Serviços em Node.js e NestJS estruturados com Clean Architecture, SOLID e contratos técnicos bem definidos.',
    Icon: Server,
    tone: 'navy' as const,
  },
  {
    index: '03',
    title: 'Engenharia de & com IA',
    summary:
      'Soluções com RAG, MCP e Agentes autônomos, somadas a Agent Harness, Skills e Second Brain no fluxo de engenharia.',
    Icon: Bot,
    tone: 'teal' as const,
  },
  {
    index: '04',
    title: 'Entrega & estabilidade',
    summary:
      'Esteiras CI/CD automatizadas, malha de testes ponta a ponta e governança de observabilidade em produção.',
    Icon: Activity,
    tone: 'navy' as const,
  },
] as const;

type Props = {
  profile: Profile;
};

export function AboutSection({ profile }: Props) {
  const allParagraphs = profile.bio
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  const paragraphs = allParagraphs.length > 1 ? allParagraphs.slice(1) : allParagraphs;
  const [leadStatement, ...bodyParagraphs] = paragraphs;

  return (
    <SectionWrapper id="about" surface="subtle" spacing="default">
      {/* Main framed 2-column About Card (inspired by reference dossier) */}
      <div className="rounded-3xl border border-border-base bg-bg-card p-6 sm:p-10 shadow-ds-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Narrative + actions */}
          <div className="lg:col-span-7 min-w-0 flex flex-col">
            <SectionTitle
              index="01"
              eyebrow="Sobre mim"
              title="Base sólida, foco em produto real"
            />

            <div className="mt-6 space-y-4 max-w-[62ch]">
              {leadStatement && (
                <p className="text-base sm:text-lg font-bold text-fg-base leading-snug tracking-[-0.01em] border-l-[3px] border-fg-accent pl-4">
                  {leadStatement}
                </p>
              )}
              {bodyParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-[15.5px] text-fg-secondary leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#experience"
                className="inline-flex items-center justify-center gap-2 min-h-[var(--target-size)] px-5 py-2.5 rounded-xl bg-bg-subtle border border-border-strong text-fg-base text-xs sm:text-sm font-semibold hover:border-fg-accent hover:text-fg-accent transition-colors duration-200"
              >
                <span>Ver trajetória</span>
                <ArrowDown size={15} aria-hidden="true" />
              </a>
              <a
                href={profile.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 min-h-[var(--target-size)] px-4 py-2.5 rounded-xl text-fg-accent text-xs sm:text-sm font-semibold hover:bg-bg-teal-soft transition-colors duration-200"
              >
                <span>Perfil no LinkedIn</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Structured Quick-Facts Profile Card */}
          <div className="lg:col-span-5 min-w-0">
            <dl className="rounded-2xl border border-border-base bg-bg-subtle divide-y divide-border-subtle overflow-hidden">
              <div className="flex items-center gap-3.5 px-5 py-4">
                <span
                  aria-hidden="true"
                  className="size-10 rounded-xl bg-bg-navy-soft border border-border-navy-soft text-fg-navy-soft inline-flex items-center justify-center shrink-0"
                >
                  <User size={17} />
                </span>
                <div className="min-w-0">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-fg-muted">
                    Nome
                  </dt>
                  <dd className="text-sm font-bold text-fg-base truncate">
                    {profile.name}
                  </dd>
                </div>
              </div>

              <div className="flex items-center gap-3.5 px-5 py-4">
                <span
                  aria-hidden="true"
                  className="size-10 rounded-xl bg-bg-teal-soft border border-border-teal-soft text-fg-teal-soft inline-flex items-center justify-center shrink-0"
                >
                  <Building2 size={17} />
                </span>
                <div className="min-w-0">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-fg-muted">
                    Atuação atual
                  </dt>
                  <dd className="text-sm font-bold text-fg-base truncate">
                    {`${profile.company} · Senior Engineer`}
                  </dd>
                </div>
              </div>

              {profile.socialLinks.email && (
                <div className="flex items-center gap-3.5 px-5 py-4">
                  <span
                    aria-hidden="true"
                    className="size-10 rounded-xl bg-bg-navy-soft border border-border-navy-soft text-fg-navy-soft inline-flex items-center justify-center shrink-0"
                  >
                    <Mail size={17} />
                  </span>
                  <div className="min-w-0">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-fg-muted">
                      Email
                    </dt>
                    <dd className="text-sm font-semibold text-fg-base truncate">
                      <a
                        href={`mailto:${profile.socialLinks.email}`}
                        className="hover:text-fg-accent transition-colors"
                      >
                        {profile.socialLinks.email}
                      </a>
                    </dd>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-3.5 px-5 py-4">
                <span
                  aria-hidden="true"
                  className="size-10 rounded-xl bg-bg-navy-soft border border-border-navy-soft text-fg-navy-soft inline-flex items-center justify-center shrink-0"
                >
                  <MapPin size={17} />
                </span>
                <div className="min-w-0">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-fg-muted">
                    Localização
                  </dt>
                  <dd className="text-sm font-bold text-fg-base">
                    {`${profile.location} · Remoto`}
                  </dd>
                </div>
              </div>

              <div className="flex items-center gap-3.5 px-5 py-4">
                <span
                  aria-hidden="true"
                  className="size-10 rounded-xl bg-bg-teal-soft border border-border-teal-soft text-fg-accent inline-flex items-center justify-center shrink-0"
                >
                  <span className="size-2.5 rounded-full bg-teal-500" />
                </span>
                <div className="min-w-0">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-fg-muted">
                    Disponibilidade
                  </dt>
                  <dd className="text-sm font-bold text-fg-accent">
                    Aberto a projetos e colaborações
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* 4 Engineering Focus Pillars */}
      <ul
        aria-label="Pilares de atuação técnica"
        className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {ENGINEERING_PILLARS.map(({ index, title, summary, Icon, tone }) => (
          <li
            key={index}
            className="ds-card-interactive rounded-2xl border border-border-base bg-bg-card p-5 shadow-ds-xs hover:shadow-ds-md hover:border-border-strong flex flex-col"
          >
            <div className="flex items-center justify-between gap-2 mb-3.5">
              <div
                aria-hidden="true"
                className={`size-10 rounded-xl flex items-center justify-center ${
                  tone === 'teal'
                    ? 'bg-bg-teal-soft text-fg-teal-soft border border-border-teal-soft'
                    : 'bg-bg-navy-soft text-fg-navy-soft border border-border-navy-soft'
                }`}
              >
                <Icon size={18} />
              </div>
              <span className="font-mono text-xs font-medium text-fg-muted tabular-nums">
                {index}
              </span>
            </div>
            <h3 className="text-sm font-bold text-fg-base tracking-[-0.01em] mb-1.5">
              {title}
            </h3>
            <p className="text-xs sm:text-[13px] text-fg-secondary leading-relaxed">
              {summary}
            </p>
          </li>
        ))}
      </ul>
    </SectionWrapper>
  );
}
