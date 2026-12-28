import { CopyEmailButton } from '@/src/presentation/components/features/contact/CopyEmailButton';
import { LinkedInIcon } from '@/src/presentation/components/ui/icons';
import type { Profile } from '@/src/domain/entities/Profile';

export function ContactSection({ profile }: { profile: Profile }) {
  const { email, linkedin } = profile.socialLinks;

  return (
    <section
      id="contato"
      aria-labelledby="contato-title"
      className="surface-navy bg-bg-brand py-16 text-white sm:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <h2
          id="contato-title"
          className="text-3xl font-extrabold leading-[1.1] tracking-[-0.03em] sm:text-[2.5rem]"
        >
          Vamos conversar
        </h2>
        <p className="mt-4 text-base text-navy-100 sm:text-lg">
          Tem uma vaga ou um projeto? Escreva para mim.
        </p>
        <a
          href={`mailto:${email}`}
          className="mt-8 inline-block text-[clamp(1.125rem,0.5rem+2.8vw,2.25rem)] font-bold tracking-[-0.02em] text-teal-200 underline decoration-1 underline-offset-8 transition-colors duration-200 hover:text-white"
        >
          {email}
        </a>
        <div className="mt-8 flex flex-wrap gap-3">
          <CopyEmailButton email={email} />
          <a
            href={linkedin}
            target="_blank"
            rel="me noopener noreferrer"
            className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-navy-300 px-6 text-[15px] font-bold text-white transition-colors duration-200 hover:border-white hover:bg-white/10"
          >
            <LinkedInIcon size={18} />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
