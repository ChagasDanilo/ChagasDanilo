import { Award, GraduationCap } from 'lucide-react';
import { Badge } from '@/src/presentation/components/ui/Badge';
import { SectionWrapper } from '@/src/presentation/components/ui/SectionWrapper';
import { SectionTitle } from '@/src/presentation/components/ui/SectionTitle';
import type { Certificate } from '@/src/domain/entities/Certificate';
import type { Education } from '@/src/domain/entities/Education';

type Props = {
  certificates: Certificate[];
  education: Education[];
};

export function CertificatesSection({ certificates, education }: Props) {
  return (
    <SectionWrapper id="certificates" surface="subtle" spacing="default">
      <div className="mb-10">
        <SectionTitle
          index="05"
          eyebrow="Formação"
          title="Educação & certificações"
          subtitle="Formação acadêmica em tecnologia e especializações contínuas no ecossistema TypeScript e React Native."
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left column: Academic Education Plaques */}
        <div className="lg:col-span-5">
          <h3 className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-fg-muted mb-4">
            Formação acadêmica
          </h3>

          <ul className="flex flex-col gap-4">
            {education.map((edu, index) => (
              <li
                key={edu.id}
                className="ds-card-interactive rounded-2xl border border-border-base border-l-4 border-l-teal-500 bg-bg-card p-5 sm:p-6 flex flex-col gap-4 shadow-ds-xs hover:shadow-ds-md"
              >
                <div className="flex items-start gap-4">
                  <div
                    aria-hidden="true"
                    className={`shrink-0 size-10 rounded-xl flex items-center justify-center ${
                      index === 0
                        ? 'bg-bg-navy-soft text-fg-navy-soft border border-border-navy-soft'
                        : 'bg-bg-teal-soft text-fg-teal-soft border border-border-teal-soft'
                    }`}
                  >
                    <GraduationCap size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-fg-base text-sm sm:text-base font-bold leading-snug tracking-[-0.01em]">
                      {edu.name}
                    </p>
                    <p className="text-fg-secondary text-xs sm:text-sm mt-1">
                      {edu.institution}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-border-subtle flex items-center justify-between gap-2">
                  <Badge variant={edu.current ? 'teal' : 'neutral'} size="sm" mono dot={edu.current}>
                    {edu.current ? `Em curso · ${edu.period}` : edu.period}
                  </Badge>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Right column: Certifications Dossier Ledger */}
        <div className="lg:col-span-7">
          <div className="flex items-center justify-between gap-4 mb-4">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-fg-muted">
              Certificados
            </h3>
            <span className="font-mono text-xs text-fg-muted tabular-nums">
              {`${certificates.length} concluídos`}
            </span>
          </div>

          <ul className="rounded-2xl border border-border-base bg-bg-card divide-y divide-border-subtle shadow-ds-xs overflow-hidden">
            {certificates.map((cert) => (
              <li
                key={cert.id}
                className="grid grid-cols-1 sm:grid-cols-[72px_1fr_auto] items-start sm:items-center gap-2.5 sm:gap-4 px-5 py-4 border-l-[3px] border-l-transparent hover:border-l-teal-500 hover:bg-bg-subtle transition-colors duration-200"
              >
                <span className="inline-flex w-fit items-center justify-center font-mono text-xs font-medium text-fg-teal-soft bg-bg-teal-soft border border-border-teal-soft rounded-md px-2 py-0.5 tabular-nums">
                  {cert.year}
                </span>

                <div className="flex items-start gap-2.5 min-w-0">
                  <Award
                    size={16}
                    className="text-fg-accent shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-fg-base text-sm sm:text-[15px] font-semibold leading-snug">
                    {cert.name}
                  </p>
                </div>

                <div className="pl-6 sm:pl-0 sm:justify-self-end">
                  <Badge variant="navy" size="sm">
                    {cert.issuer}
                  </Badge>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionWrapper>
  );
}
