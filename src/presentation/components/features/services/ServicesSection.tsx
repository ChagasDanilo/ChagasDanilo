import { Section } from '@/src/presentation/components/ui/Section';
import { TechList } from '@/src/presentation/components/ui/TechList';
import type { Service } from '@/src/domain/entities/Service';

export function ServicesSection({ services }: { services: Service[] }) {
  return (
    <Section id="servicos" title="O que eu faço">
      <ul className="border-t border-border-base">
        {services.map((service) => (
          <li
            key={service.id}
            className="grid gap-x-10 gap-y-3 border-b border-border-base py-7 md:grid-cols-2"
          >
            <div>
              <h3 className="text-xl font-bold tracking-[-0.015em] text-fg-base">{service.name}</h3>
              <p className="mt-1.5 max-w-[44ch] text-base leading-relaxed text-fg-secondary">
                {service.summary}
              </p>
            </div>
            <TechList
              items={service.technologies}
              label={`Tecnologias de ${service.name}`}
              className="content-start md:pt-1.5"
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}
