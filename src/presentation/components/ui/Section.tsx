import type { ReactNode } from 'react';

type Props = {
  id: string;
  title: string;
  intro?: ReactNode;
  surface?: 'base' | 'subtle';
  children: ReactNode;
};

/** Page section with a heading and the shared content width. */
export function Section({ id, title, intro, surface = 'base', children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`py-16 sm:py-24 ${surface === 'subtle' ? 'bg-bg-subtle' : 'bg-bg-base'}`}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <h2
          id={`${id}-title`}
          className="text-3xl sm:text-[2.5rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-fg-base"
        >
          {title}
        </h2>
        {intro && (
          <p className="mt-4 max-w-[58ch] text-base sm:text-lg leading-relaxed text-fg-secondary">
            {intro}
          </p>
        )}
        <div className="mt-10 sm:mt-12">{children}</div>
      </div>
    </section>
  );
}
