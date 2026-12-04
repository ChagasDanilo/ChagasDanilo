import type { ReactNode } from 'react';

export type BadgeVariant =
  | 'navy'
  | 'teal'
  | 'neutral'
  | 'solid'
  | 'outline';

type Props = {
  children: ReactNode;
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
  dot?: boolean;
  mono?: boolean;
  className?: string;
};

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  navy: 'bg-bg-navy-soft text-fg-navy-soft border border-border-navy-soft',
  teal: 'bg-bg-teal-soft text-fg-teal-soft border border-border-teal-soft',
  neutral: 'bg-bg-subtle text-fg-secondary border border-border-base',
  solid: 'bg-bg-primary text-white border border-bg-primary',
  outline: 'bg-transparent text-fg-brand border border-border-strong',
};

const SIZE_CLASSES = {
  sm: 'px-2.5 py-0.5 text-[11px]',
  md: 'px-3 py-1 text-xs',
};

export function Badge({
  children,
  variant = 'neutral',
  size = 'md',
  dot = false,
  mono = false,
  className = '',
}: Props) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-semibold leading-snug ${
        mono ? 'font-mono font-medium' : ''
      } ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
    >
      {dot && (
        <span
          aria-hidden="true"
          className="size-1.5 rounded-full bg-current shrink-0"
        />
      )}
      <span>{children}</span>
    </span>
  );
}
