import { SectionWrapper } from '@/src/presentation/components/ui/SectionWrapper';
import { SectionTitle } from '@/src/presentation/components/ui/SectionTitle';
import type { Experience } from '@/src/domain/entities/Experience';

type Props = {
  experiences: Experience[];
};

function ExperienceBullet({ line }: { line: string }) {
  const colonIndex = line.indexOf(':');
  const hasPrefix = colonIndex > 0 && colonIndex < 45;

  if (!hasPrefix) {
    return <span>{line}</span>;
  }

  const label = line.slice(0, colonIndex + 1);
  const body = line.slice(colonIndex + 1);

  return (
    <span>
      <strong className="font-semibold text-white">{label}</strong>
      {body}
    </span>
  );
}

export function ExperienceSection({ experiences }: Props) {
  return (
    <SectionWrapper id="experience" surface="base" spacing="default">
      <SectionTitle title="Onde trabalhei" />
      <div className="flex flex-col">
        {experiences.map((exp, i) => {
          const isLast = i === experiences.length - 1;
          return (
            <article
              key={exp.id}
              className={`relative pl-10 sm:pl-12 ${isLast ? '' : 'pb-12'}`}
            >
              {!isLast && (
                <div
                  aria-hidden="true"
                  className="absolute left-3.5 sm:left-4 top-8 bottom-0 w-px bg-white/15"
                />
              )}

              <div
                aria-hidden="true"
                className={`absolute left-0 top-0.5 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border ${
                  exp.current
                    ? 'bg-violet-950 border-violet-500'
                    : 'bg-[#16161a] border-white/15'
                }`}
              >
                <div
                  className={`w-2 h-2 rounded-full ${
                    exp.current ? 'bg-violet-400' : 'bg-zinc-400'
                  }`}
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-4 lg:gap-10 items-start">
                <div>
                  <h3 className="text-white font-semibold text-lg leading-snug">
                    {exp.role}
                  </h3>
                  <p className="text-violet-400 text-sm font-medium mt-1">{exp.company}</p>
                  <span className="mt-2.5 inline-flex items-center text-xs font-mono tabular-nums text-zinc-300 bg-white/[0.03] border border-white/10 px-3 py-1 rounded-full">
                    {exp.period}
                    {exp.current && <span className="ml-2 text-violet-300">● atual</span>}
                  </span>
                </div>

                <div className="max-w-[68ch]">
                  <ul className="flex flex-col gap-2.5 mb-5">
                    {exp.description.map((line) => (
                      <li
                        key={line}
                        className="text-zinc-300 text-sm sm:text-[15px] leading-relaxed flex items-start gap-2.5"
                      >
                        <span className="text-violet-400 mt-0.5 shrink-0" aria-hidden="true">
                          ▸
                        </span>
                        <ExperienceBullet line={line} />
                      </li>
                    ))}
                  </ul>

                  <ul
                    className="flex flex-wrap gap-2"
                    aria-label={`Tecnologias utilizadas em ${exp.company}`}
                  >
                    {exp.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="text-xs px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-zinc-300"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
