import { Award, GraduationCap } from 'lucide-react';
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
    <SectionWrapper id="certificates" surface="elevated" spacing="compact">
      <SectionTitle title="Formação & Certificados" />

      <div className="mb-10">
        <h3 className="text-base font-semibold text-white mb-4">Formação Acadêmica</h3>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {education.map((edu) => (
            <li
              key={edu.id}
              className="flex flex-col justify-between gap-4 p-5 rounded-xl bg-white/[0.03] border border-white/10"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <div
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 w-9 h-9 rounded-lg bg-violet-950/60 border border-violet-800/50 flex items-center justify-center"
                >
                  <GraduationCap size={17} className="text-violet-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-zinc-100 text-sm sm:text-base font-medium leading-snug">
                    {edu.name}
                  </p>
                  <p className="text-zinc-400 text-xs sm:text-sm mt-1">{edu.institution}</p>
                </div>
              </div>

              <span
                className={`self-start text-xs font-mono tabular-nums px-2.5 py-1 rounded-md border ${
                  edu.current
                    ? 'bg-violet-950/60 text-violet-200 border-violet-700/60'
                    : 'bg-white/[0.04] text-zinc-300 border-white/10'
                }`}
              >
                {edu.current ? `Em curso · ${edu.period}` : edu.period}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-base font-semibold text-white mb-4">Certificados</h3>
        <ul className="border-y border-white/[0.08] divide-y divide-white/[0.08]">
          {certificates.map((cert) => (
            <li
              key={cert.id}
              className="flex flex-col sm:grid sm:grid-cols-[1fr_auto] sm:items-center gap-1.5 sm:gap-6 py-4"
            >
              <div className="flex items-start gap-3 min-w-0">
                <Award size={16} className="text-violet-400 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-zinc-200 text-sm sm:text-[15px] font-medium leading-snug">
                  {cert.name}
                </p>
              </div>
              <p className="pl-7 sm:pl-0 shrink-0 text-zinc-400 text-xs sm:text-sm tabular-nums sm:text-right">
                {cert.issuer} · {cert.year}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </SectionWrapper>
  );
}
