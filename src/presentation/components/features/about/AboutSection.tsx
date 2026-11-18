import Image from 'next/image';
import { MapPin, Building2 } from 'lucide-react';
import { SectionWrapper } from '@/src/presentation/components/ui/SectionWrapper';
import { SectionTitle } from '@/src/presentation/components/ui/SectionTitle';
import type { Profile } from '@/src/domain/entities/Profile';

type Props = {
  profile: Profile;
};

export function AboutSection({ profile }: Props) {
  const allParagraphs = profile.bio
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  // Hero already highlights the opening sentence; avoid repeating it immediately below.
  const paragraphs = allParagraphs.length > 1 ? allParagraphs.slice(1) : allParagraphs;

  return (
    <SectionWrapper id="about" surface="elevated" spacing="compact">
      <SectionTitle title="Quem sou eu" />
      <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] lg:grid-cols-[224px_1fr] gap-6 md:gap-12 items-start">
        <div className="flex flex-row md:flex-col items-center md:items-start gap-4 md:gap-5">
          <div className="relative w-20 h-20 md:w-48 md:h-48 lg:w-56 lg:h-56 shrink-0">
            <div className="hidden md:block absolute inset-0 rounded-2xl bg-violet-600 rotate-3 opacity-20" aria-hidden="true" />
            <div className="hidden md:block absolute inset-0 rounded-2xl bg-violet-500 -rotate-2 opacity-10" aria-hidden="true" />
            <Image
              src={profile.avatarUrl}
              alt={profile.name}
              width={224}
              height={224}
              sizes="(max-width: 767px) 80px, (max-width: 1023px) 192px, 224px"
              className="relative rounded-xl md:rounded-2xl object-cover w-full h-full border border-white/15"
            />
          </div>

          <div className="flex flex-col gap-2 text-sm text-zinc-300">
            <div className="flex items-center gap-2">
              <Building2 size={15} className="text-violet-400 shrink-0" aria-hidden="true" />
              <span>{profile.company}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={15} className="text-violet-400 shrink-0" aria-hidden="true" />
              <span>{profile.location}</span>
            </div>
          </div>
        </div>

        <div className="max-w-[65ch] space-y-4">
          {paragraphs.map((paragraph, index) => (
            <p key={index} className="text-zinc-300 text-base sm:text-lg leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
