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
    <div className={`flex items-center gap-3.5 ${className}`}>
      <span className="font-mono-num text-xs font-semibold tracking-[0.06em] text-[var(--accent-ink)] shrink-0">
        {index}
      </span>
      <motion.span
        aria-hidden="true"
        initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.65, ease: KCG_EASE }}
        className="h-[1px] w-10 origin-left bg-[#C25E2C] shrink-0"
      />
      <p className="text-xs font-semibold tracking-[0.04em] text-[var(--ink-secondary)]">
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
 * Subtle, slow-breathing translucent champagne, warm copper, and pearl-slate bokeh spheres
 * for quiet architectural depth without ever competing with text legibility.
 */
export function AmbientGlassBubbles({ variant = 'hero' }: AmbientGlassBubblesProps) {
  if (variant === 'contact') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="bubble-drift-a absolute -top-20 -right-16 h-72 w-72 rounded-full opacity-55 dark:opacity-30"
          style={{
            background:
              'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.75) 0%, rgba(194,94,44,0.16) 48%, rgba(194,94,44,0) 74%)',
            filter: 'blur(2px)',
          }}
        />
        <div
          className="bubble-drift-b absolute -bottom-24 left-8 h-80 w-80 rounded-full opacity-50 dark:opacity-25"
          style={{
            background:
              'radial-gradient(circle at 40% 40%, rgba(255,255,255,0.8) 0%, rgba(71,85,105,0.12) 52%, rgba(71,85,105,0) 76%)',
            filter: 'blur(3px)',
          }}
        />
      </div>
    );
  }

  if (variant === 'pricing') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="bubble-drift-c absolute top-16 left-[8%] h-64 w-64 rounded-full opacity-45 dark:opacity-25"
          style={{
            background:
              'radial-gradient(circle at 32% 32%, rgba(255,255,255,0.75) 0%, rgba(229,212,191,0.36) 46%, rgba(229,212,191,0) 74%)',
            filter: 'blur(2px)',
          }}
        />
        <div
          className="bubble-drift-b absolute bottom-20 right-[6%] h-72 w-72 rounded-full opacity-45 dark:opacity-25"
          style={{
            background:
              'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.7) 0%, rgba(194,94,44,0.13) 48%, rgba(194,94,44,0) 74%)',
            filter: 'blur(2px)',
          }}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Champagne pearl sphere (top-left atmospheric refraction) */}
      <div
        className="bubble-drift-a absolute -top-24 -left-16 h-[340px] w-[340px] rounded-full opacity-70 dark:opacity-30"
        style={{
          background:
            'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.88) 0%, rgba(232,216,196,0.38) 46%, rgba(232,216,196,0) 74%)',
          boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.65)',
          filter: 'blur(1px)',
        }}
      />
      {/* Subtle copper-champagne sphere (upper-right behind visual frame) */}
      <div
        className="bubble-drift-b absolute top-24 right-[-70px] h-[380px] w-[380px] rounded-full opacity-60 dark:opacity-28"
        style={{
          background:
            'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.78) 0%, rgba(194,94,44,0.14) 48%, rgba(194,94,44,0) 74%)',
          filter: 'blur(2px)',
        }}
      />
      {/* Refined slate-pearl sphere (lower center-right subtle depth) */}
      <div
        className="bubble-drift-c absolute bottom-10 left-[44%] h-[250px] w-[250px] rounded-full opacity-55 dark:opacity-22"
        style={{
          background:
            'radial-gradient(circle at 36% 32%, rgba(255,255,255,0.8) 0%, rgba(71,85,105,0.11) 50%, rgba(71,85,105,0) 76%)',
          filter: 'blur(2px)',
        }}
      />
    </div>
  );
}
