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
  damping: 26,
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
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.16 }}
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

export function SectionIndexHeader({
  index,
  label,
  className = '',
}: SectionIndexHeaderProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className="font-mono-num text-[11.5px] font-medium tracking-[0.06em] text-[var(--accent-mocha-deep)] shrink-0">
        {index}
      </span>
      <motion.span
        aria-hidden="true"
        initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.65, ease: KCG_EASE }}
        className="h-[1px] w-8 origin-left bg-[var(--stone-line)] shrink-0"
      />
      <p className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[var(--ink-secondary)]">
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
 * Whisper-quiet translucent linen & warm stone floating bubbles
 * inspired by upscale luxury tech websites (strictly neutral tones).
 */
export function AmbientGlassBubbles({ variant = 'hero' }: AmbientGlassBubblesProps) {
  if (variant === 'pricing') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="bubble-drift-a absolute -top-20 -right-24 h-[380px] w-[380px] rounded-full border border-[rgba(255,255,255,0.65)]"
          style={{
            background:
              'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.62) 0%, rgba(232,223,212,0.28) 55%, rgba(232,223,212,0) 76%)',
          }}
        />
        <div
          className="bubble-drift-b absolute bottom-12 -left-20 h-[300px] w-[300px] rounded-full border border-[rgba(255,255,255,0.5)]"
          style={{
            background:
              'radial-gradient(circle at 40% 35%, rgba(255,255,255,0.54) 0%, rgba(214,202,188,0.22) 56%, rgba(214,202,188,0) 78%)',
          }}
        />
      </div>
    );
  }

  if (variant === 'contact') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="bubble-drift-c absolute top-8 right-[8%] h-[280px] w-[280px] rounded-full border border-[rgba(255,255,255,0.58)]"
          style={{
            background:
              'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.56) 0%, rgba(226,216,204,0.24) 55%, rgba(226,216,204,0) 76%)',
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
      <div
        className="bubble-drift-a absolute -top-16 right-[6%] h-[340px] w-[340px] sm:h-[460px] sm:w-[460px] rounded-full border border-[rgba(255,255,255,0.72)]"
        style={{
          background:
            'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.7) 0%, rgba(235,227,216,0.34) 50%, rgba(235,227,216,0) 76%)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.85)',
        }}
      />
      <div
        className="bubble-drift-b absolute top-[24%] -left-24 h-[260px] w-[260px] sm:h-[360px] sm:w-[360px] rounded-full border border-[rgba(255,255,255,0.62)]"
        style={{
          background:
            'radial-gradient(circle at 36% 32%, rgba(255,255,255,0.64) 0%, rgba(220,209,196,0.26) 52%, rgba(220,209,196,0) 78%)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.78)',
        }}
      />
      <div
        className="bubble-drift-c hidden md:block absolute bottom-[14%] right-[16%] h-[190px] w-[190px] rounded-full border border-[rgba(255,255,255,0.68)]"
        style={{
          background:
            'radial-gradient(circle at 34% 30%, rgba(255,255,255,0.66) 0%, rgba(214,202,188,0.22) 56%, rgba(214,202,188,0) 78%)',
        }}
      />
    </div>
  );
}
