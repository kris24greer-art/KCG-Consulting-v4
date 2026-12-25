import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const KCG_EASE = [0.16, 1, 0.3, 1] as const;

export const BUBBLE_SPRING = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 34,
  mass: 0.82,
};

export const LIFT_SPRING = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 26,
};

interface EditorialRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Curtain / Mask typography & block reveal with subtle optical focus-pull.
 * Falls back to instant display when prefers-reduced-motion is active.
 */
export function EditorialReveal({
  children,
  delay = 0,
  className = '',
}: EditorialRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 24, filter: 'blur(5px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.65, delay, ease: KCG_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface SectionIndexHeaderProps {
  index: string;
  label: string;
  className?: string;
}

/**
 * Architectural numbered editorial index with animated hairline draw.
 */
export function SectionIndexHeader({
  index,
  label,
  className = '',
}: SectionIndexHeaderProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className="font-mono-num text-[11.5px] font-semibold tracking-[0.06em] text-[var(--accent-ink)] shrink-0">
        {index}
      </span>
      <motion.span
        aria-hidden="true"
        initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.65, ease: KCG_EASE }}
        className="h-[1px] w-8 origin-left bg-[var(--accent-bronze)]/75 shrink-0"
      />
      <p className="text-[12px] font-semibold tracking-[0.03em] text-[var(--ink-secondary)]">
        {label}
      </p>
    </div>
  );
}

interface HairlineDrawProps {
  className?: string;
}

export function HairlineDraw({ className = '' }: HairlineDrawProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.75, ease: KCG_EASE }}
      className={`h-[1px] w-full origin-left bg-[var(--border-hairline)] ${className}`}
    />
  );
}

interface AmbientGlassBubblesProps {
  variant?: 'hero' | 'contact' | 'pricing';
}

/**
 * Retained for API compatibility across sections.
 * v5 strictly forbids ambient radial blur orbs; architectural depth comes from
 * real Three.js terrain, matte obsidian surfaces, and frosted glass specular rims.
 */
export function AmbientGlassBubbles(_props: AmbientGlassBubblesProps) {
  return null;
}
