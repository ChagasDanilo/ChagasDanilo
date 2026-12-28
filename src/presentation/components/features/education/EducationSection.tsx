import { Section } from '@/src/presentation/components/ui/Section';
import type { Certificate } from '@/src/domain/entities/Certificate';
import type { Education } from '@/src/domain/entities/Education';

type Entry = { id: string; name: string; detail: string };

function EntryList({ title, entries }: { title: string; entries: Entry[] }) {
  return (
    <div>
      <h3 className="text-xl font-bold tracking-[-0.015em] text-fg-base">{title}</h3>
      <ul className="mt-5 space-y-4">
        {entries.map((entry) => (
          <li key={entry.id}>
            <p className="text-base font-semibold text-fg-base">{entry.name}</p>
            <p className="text-[15px] text-fg-muted">{entry.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

type Props = {
  education: Education[];
  certificates: Certificate[];
};

export function EducationSection({ education, certificates }: Props) {
  return (
    <Section id="formacao" title="Formação" surface="subtle">
      <div className="grid gap-x-14 gap-y-12 md:grid-cols-2">
        <EntryList
          title="Acadêmica"
          entries={education.map(({ id, name, institution, period }) => ({
            id,
            name,
            detail: `${institution}, ${period}`,
          }))}
        />
        <EntryList
          title="Certificados"
          entries={certificates.map(({ id, name, issuer, year }) => ({
            id,
            name,
            detail: `${issuer}, ${year}`,
          }))}
        />
      </div>
    </Section>
  );
}
