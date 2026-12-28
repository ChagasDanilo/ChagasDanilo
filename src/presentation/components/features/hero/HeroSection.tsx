import Image from 'next/image';
import { ArrowDown, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '@/src/presentation/components/ui/icons';
import type { Profile } from '@/src/domain/entities/Profile';

export function HeroSection({ profile }: { profile: Profile }) {
  const { github, linkedin, email } = profile.socialLinks;

  return (
    <section id="top" className="surface-navy bg-bg-brand text-white">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-20 md:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] lg:gap-16">
        <div className="hero-enter">
          <h1>
            <span className="block text-[clamp(2.75rem,1.6rem+5vw,5rem)] font-extrabold leading-[1.02] tracking-[-0.04em]">
              {profile.name}
            </span>
            <span className="mt-4 block text-xl font-semibold leading-snug text-teal-200 sm:text-2xl">
              {profile.title} em {profile.focus}
            </span>
          </h1>
          <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-navy-100 sm:text-lg">
            {profile.bio}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${email}`}
              className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-white px-4 sm:px-6 text-[15px] font-bold text-navy-600 transition-colors duration-200 hover:bg-teal-100"
            >
              <Mail size={18} aria-hidden="true" />
              Enviar email
            </a>
            <a
              href="#projetos"
              className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-navy-300 px-4 sm:px-6 text-[15px] font-bold text-white transition-colors duration-200 hover:border-white hover:bg-white/10"
            >
              Ver projetos
              <ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>

          <ul className="mt-6 flex flex-wrap items-center gap-x-6 text-[15px] font-semibold">
            <li>
              <a
                href={linkedin}
                target="_blank"
                rel="me noopener noreferrer"
                className="inline-flex min-h-[var(--target-size)] items-center gap-2 text-navy-100 transition-colors duration-200 hover:text-white"
              >
                <LinkedInIcon size={18} />
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={github}
                target="_blank"
                rel="me noopener noreferrer"
                className="inline-flex min-h-[var(--target-size)] items-center gap-2 text-navy-100 transition-colors duration-200 hover:text-white"
              >
                <GitHubIcon size={18} />
                GitHub
              </a>
            </li>
            <li className="text-navy-200">{profile.location}</li>
          </ul>
        </div>

        <Image
          src={profile.avatarPath}
          alt={`Foto de ${profile.name}, ${profile.title}`}
          width={460}
          height={460}
          preload
          sizes="(max-width: 767px) 16rem, 25rem"
          className="order-first aspect-square w-40 rounded-2xl object-cover sm:w-56 md:order-none md:w-full"
        />
      </div>
    </section>
  );
}
