'use client';

import { MotionConfig } from 'framer-motion';
import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
};

/** Wraps the application in Framer Motion's user reduced-motion preference context. */
export function MotionProvider({ children }: Props) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
