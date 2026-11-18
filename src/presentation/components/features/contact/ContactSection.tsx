import { Mail, MapPin } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '@/src/presentation/components/ui/icons';
import { SectionWrapper } from '@/src/presentation/components/ui/SectionWrapper';
import type { Profile } from '@/src/domain/entities/Profile';

type Props = {
  profile: Profile;
};

export function ContactSection({ profile }: Props) {
  return (
    <SectionWrapper id="contact" surface="base" spacing="spacious">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-5">
          Vamos trabalhar juntos?
        </h2>
        <p className="text-zinc-300 text-base sm:text-lg mb-9 leading-relaxed max-w-[52ch] mx-auto">
          Estou aberto a novas oportunidades, projetos freelance e colaborações. Se quiser conversar, minha caixa de entrada está sempre aberta.
        </p>

        <div className="flex flex-col sm:flex-row gap-3.5 justify-center mb-10">
          {profile.socialLinks.email && (
            <a
              href={`mailto:${profile.socialLinks.email}`}
              className="inline-flex items-center justify-center gap-2 min-h-12 px-8 py-3 rounded-full bg-violet-600 text-white font-medium hover:bg-violet-500 transition-colors duration-200 shadow-lg shadow-violet-950/60"
            >
              <Mail size={16} aria-hidden="true" />
              Enviar email
            </a>
          )}
          <a
            href={profile.socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-12 px-8 py-3 rounded-full bg-white/[0.05] border border-white/15 text-zinc-100 font-medium hover:border-violet-400/60 hover:bg-white/[0.1] transition-colors duration-200"
          >
            <LinkedInIcon size={16} />
            LinkedIn
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-zinc-400 text-sm">
          <a
            href={profile.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors inline-flex items-center gap-1.5 min-h-[var(--target-size)] px-2.5 rounded-lg"
          >
            <GitHubIcon size={14} />
            <span>GitHub</span>
          </a>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={14} aria-hidden="true" />
            <span>{profile.location}</span>
          </span>
        </div>
      </div>
    </SectionWrapper>
  );
}
