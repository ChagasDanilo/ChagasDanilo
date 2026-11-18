type Props = {
  title: string;
  subtitle?: string;
};

/** Section heading hierarchy without decorative eyebrow kickers. */
export function SectionTitle({ title, subtitle }: Props) {
  return (
    <div className="mb-10 sm:mb-12">
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-zinc-400 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className="mt-4 h-0.5 w-10 rounded-full bg-violet-500" aria-hidden="true" />
    </div>
  );
}
