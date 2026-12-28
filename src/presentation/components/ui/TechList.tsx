type Props = {
  items: string[];
  label: string;
  className?: string;
};

/** Technical keywords as plain, readable text. */
export function TechList({ items, label, className = '' }: Props) {
  return (
    <ul
      aria-label={label}
      className={`flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[13px] leading-snug text-fg-muted ${className}`}
    >
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
