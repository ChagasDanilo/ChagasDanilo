type Props = {
  index?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
};

/**
 * Editorial section header with monospace Desenvolve Tech Teal index marker.
 */
export function SectionTitle({
  index,
  eyebrow,
  title,
  subtitle,
  className = '',
}: Props) {
  return (
    <div className={className}>
      {(index || eyebrow) && (
        <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.12em] text-fg-accent mb-2.5">
          {index && <span className="tabular-nums">{index}</span>}
          {index && eyebrow && (
            <span aria-hidden="true" className="text-border-strong">
              /
            </span>
          )}
          {eyebrow && <span>{eyebrow}</span>}
        </p>
      )}
      <h2 className="text-2xl sm:text-3xl lg:text-[2.125rem] font-extrabold tracking-[-0.025em] leading-[1.15] text-fg-base">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-fg-secondary max-w-[52ch]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
