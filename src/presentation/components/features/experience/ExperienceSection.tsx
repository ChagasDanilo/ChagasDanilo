import { Section } from '@/src/presentation/components/ui/Section';
import { TechList } from '@/src/presentation/components/ui/TechList';
import type { Experience } from '@/src/domain/entities/Experience';

export function ExperienceSection({ experiences }: { experiences: Experience[] }) {
  return (
    <Section id="experiencia" title="Experiência">
      <ol className="space-y-12">
        {experiences.map((experience) => (
          <li
            key={experience.id}
            className="grid gap-x-10 gap-y-3 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]"
          >
            <div>
              <p className="text-lg font-bold leading-snug text-fg-accent">{experience.company}</p>
              <p className="mt-1 text-[15px] text-fg-muted">{experience.period}</p>
            </div>
            <div>
              <h3 className="text-xl font-bold leading-snug tracking-[-0.015em] text-fg-base">
                {experience.role}
              </h3>
              <ul className="mt-3 max-w-[66ch] list-disc space-y-1.5 pl-5 text-base leading-relaxed text-fg-secondary marker:text-fg-accent">
                {experience.description.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <TechList
                items={experience.techStack}
                label={`Tecnologias usadas em ${experience.company}`}
                className="mt-4"
              />
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
