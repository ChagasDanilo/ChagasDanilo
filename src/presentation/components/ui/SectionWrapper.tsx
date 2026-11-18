'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

type SurfaceVariant = 'base' | 'elevated';
type SpacingVariant = 'default' | 'compact' | 'spacious';

type Props = {
  id: string;
  children: ReactNode;
  surface?: SurfaceVariant;
  spacing?: SpacingVariant;
  className?: string;
};

// Translucent surfaces let the fixed PageBackground glow through; elevated bands
// use hairlines that fade out at the edges instead of hard full-width borders.
const HAIRLINE =
  'before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/[0.09] before:to-transparent after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-gradient-to-r after:from-transparent after:via-white/[0.09] after:to-transparent';

const SURFACE_CLASSES: Record<SurfaceVariant, string> = {
  base: '',
  elevated: `bg-white/[0.018] ${HAIRLINE}`,
};

const SPACING_CLASSES: Record<SpacingVariant, string> = {
  compact: 'py-16 sm:py-20',
  default: 'py-20 sm:py-24',
  spacious: 'py-24 sm:py-28',
};

/**
 * Full-bleed section wrapper separating surface bands from the centered content measure.
 */
export function SectionWrapper({
  id,
  children,
  surface = 'base',
  spacing = 'default',
  className = '',
}: Props) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-20 ${SURFACE_CLASSES[surface]} ${SPACING_CLASSES[spacing]} ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-5xl mx-auto px-6"
      >
        {children}
      </motion.div>
    </section>
  );
}
