import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const KCG_EASE = [0.16, 1, 0.3, 1] as const;

export const BUBBLE_SPRING = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 32,
  mass: 0.85,
};

export const LIFT_SPRING = {
  type: 'spring' as const,
  stiffness: 340,
  damping: 28,
};

interface EditorialRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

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
    <div className={className}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.16 }}
        transition={{ duration: 0.62, delay, ease: KCG_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface SectionIndexHeaderProps {
  index?: string;
  label: string;
  className?: string;
}

export function SectionIndexHeader({
  label,
  className = '',
}: SectionIndexHeaderProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <motion.span
        aria-hidden="true"
        initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: KCG_EASE }}
        className="h-[1.5px] w-7 origin-left bg-[var(--accent-cedar)] shrink-0"
      />
      <p className="text-[11.5px] font-semibold tracking-[0.14em] uppercase text-[var(--accent-pine)]">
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
      transition={{ duration: 0.72, ease: KCG_EASE }}
      className={`h-[1px] w-full origin-left bg-[var(--border-hairline)] ${className}`}
    />
  );
}

interface AmbientGlassBubblesProps {
  variant?:
    | 'hero'
    | 'capabilities'
    | 'carousel'
    | 'pricing'
    | 'about'
    | 'contact'
    | 'footer';
}

/**
 * Intentionally returns null — floating spheres removed everywhere per Kris's direction.
 */
export function AmbientGlassBubbles(_props: AmbientGlassBubblesProps) {
  return null;
}
