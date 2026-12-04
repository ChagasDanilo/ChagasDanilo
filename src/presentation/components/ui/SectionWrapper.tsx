import type { ReactNode } from 'react';

type SurfaceVariant = 'base' | 'subtle';
type SpacingVariant = 'compact' | 'default' | 'spacious';

type Props = {
  id: string;
  children: ReactNode;
  surface?: SurfaceVariant;
  spacing?: SpacingVariant;
  bordered?: boolean;
  className?: string;
};

const SURFACE_CLASSES: Record<SurfaceVariant, string> = {
  base: 'bg-bg-base text-fg-base',
  subtle: 'bg-bg-subtle text-fg-base',
};

const SPACING_CLASSES: Record<SpacingVariant, string> = {
  compact: 'py-16 sm:py-20',
  default: 'py-20 sm:py-24',
  spacious: 'py-20 sm:py-28',
};

/**
 * Full-bleed adaptive surface band wrapping the centered editorial grid.
 */
export function SectionWrapper({
  id,
  children,
  surface = 'base',
  spacing = 'default',
  bordered = true,
  className = '',
}: Props) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-20 ${SURFACE_CLASSES[surface]} ${SPACING_CLASSES[spacing]} ${
        bordered ? 'border-t border-border-subtle' : ''
      } ${className}`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">{children}</div>
    </section>
  );
}
