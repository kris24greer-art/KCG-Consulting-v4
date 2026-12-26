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
  /** Kept optional for call-site compatibility; no robotic index prefix rendered. */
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
        className="h-[1px] w-7 origin-left bg-[var(--accent-mocha)] shrink-0"
      />
      <p className="text-[11.5px] font-semibold tracking-[0.14em] uppercase text-[var(--accent-mocha-deep)]">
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
 * Soft translucent champagne/linen/mocha floating bubbles placed behind every
 * frosted-glass section so Apple transparent-mode refraction feels genuinely dimensional.
 */
export function AmbientGlassBubbles({ variant = 'hero' }: AmbientGlassBubblesProps) {
  if (variant === 'capabilities') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="bubble-drift-b absolute top-14 -left-24 h-[420px] w-[420px] rounded-full border border-[rgba(255,252,247,0.48)]"
          style={{
            background:
              'radial-gradient(circle at 35% 30%, rgba(252,248,242,0.58) 0%, rgba(188,168,146,0.34) 54%, rgba(188,168,146,0) 78%)',
          }}
        />
        <div
          className="bubble-drift-a absolute top-[38%] -right-28 h-[460px] w-[460px] rounded-full border border-[rgba(255,252,247,0.50)]"
          style={{
            background:
              'radial-gradient(circle at 34% 28%, rgba(252,249,244,0.56) 0%, rgba(164,142,122,0.32) 52%, rgba(164,142,122,0) 78%)',
          }}
        />
        <div
          className="bubble-drift-c absolute bottom-10 left-[32%] h-[320px] w-[320px] rounded-full border border-[rgba(255,252,247,0.42)]"
          style={{
            background:
              'radial-gradient(circle at 38% 34%, rgba(250,245,238,0.52) 0%, rgba(176,158,138,0.28) 54%, rgba(176,158,138,0) 78%)',
          }}
        />
      </div>
    );
  }

  if (variant === 'carousel') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="bubble-drift-a absolute top-[18%] left-[10%] h-[420px] w-[420px] rounded-full border border-[rgba(255,252,247,0.48)]"
          style={{
            background:
              'radial-gradient(circle at 34% 30%, rgba(252,249,244,0.58) 0%, rgba(182,162,140,0.32) 54%, rgba(182,162,140,0) 78%)',
          }}
        />
        <div
          className="bubble-drift-b absolute bottom-[12%] right-[8%] h-[480px] w-[480px] rounded-full border border-[rgba(255,252,247,0.48)]"
          style={{
            background:
              'radial-gradient(circle at 36% 28%, rgba(252,248,242,0.54) 0%, rgba(158,136,116,0.32) 52%, rgba(158,136,116,0) 78%)',
          }}
        />
      </div>
    );
  }

  if (variant === 'pricing') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="bubble-drift-a absolute -top-24 right-[4%] h-[460px] w-[460px] rounded-full border border-[rgba(255,252,247,0.48)]"
          style={{
            background:
              'radial-gradient(circle at 34% 30%, rgba(252,249,244,0.56) 0%, rgba(178,156,134,0.36) 54%, rgba(178,156,134,0) 78%)',
          }}
        />
        <div
          className="bubble-drift-b absolute top-[46%] -left-24 h-[440px] w-[440px] rounded-full border border-[rgba(255,252,247,0.46)]"
          style={{
            background:
              'radial-gradient(circle at 38% 32%, rgba(252,248,242,0.54) 0%, rgba(162,140,118,0.34) 52%, rgba(162,140,118,0) 78%)',
          }}
        />
        <div
          className="bubble-drift-c absolute bottom-12 right-[18%] h-[340px] w-[340px] rounded-full border border-[rgba(255,252,247,0.44)]"
          style={{
            background:
              'radial-gradient(circle at 36% 32%, rgba(250,246,238,0.52) 0%, rgba(186,166,144,0.30) 54%, rgba(186,166,144,0) 78%)',
          }}
        />
      </div>
    );
  }

  if (variant === 'about') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="bubble-drift-c absolute top-10 right-[10%] h-[380px] w-[380px] rounded-full border border-[rgba(255,252,247,0.46)]"
          style={{
            background:
              'radial-gradient(circle at 34% 30%, rgba(252,249,244,0.56) 0%, rgba(178,158,138,0.32) 54%, rgba(178,158,138,0) 78%)',
          }}
        />
        <div
          className="bubble-drift-a absolute bottom-12 -left-20 h-[360px] w-[360px] rounded-full border border-[rgba(255,252,247,0.44)]"
          style={{
            background:
              'radial-gradient(circle at 38% 32%, rgba(252,248,242,0.52) 0%, rgba(166,144,124,0.30) 54%, rgba(166,144,124,0) 78%)',
          }}
        />
      </div>
    );
  }

  if (variant === 'contact' || variant === 'footer') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="bubble-drift-b absolute -top-12 right-[8%] h-[380px] w-[380px] rounded-full border border-[rgba(255,252,247,0.46)]"
          style={{
            background:
              'radial-gradient(circle at 35% 30%, rgba(252,248,242,0.56) 0%, rgba(172,150,128,0.34) 54%, rgba(172,150,128,0) 78%)',
          }}
        />
        <div
          className="bubble-drift-a absolute bottom-4 left-[6%] h-[320px] w-[320px] rounded-full border border-[rgba(255,252,247,0.42)]"
          style={{
            background:
              'radial-gradient(circle at 36% 32%, rgba(250,246,238,0.50) 0%, rgba(160,138,118,0.28) 56%, rgba(160,138,118,0) 78%)',
          }}
        />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="bubble-drift-a absolute -top-16 right-[4%] h-[380px] w-[380px] sm:h-[520px] sm:w-[520px] rounded-full border border-[rgba(255,252,247,0.56)]"
        style={{
          background:
            'radial-gradient(circle at 32% 28%, rgba(253,250,245,0.68) 0%, rgba(182,160,138,0.38) 50%, rgba(182,160,138,0) 76%)',
          boxShadow: 'inset 0 1px 0 rgba(255,253,250,0.72)',
        }}
      />
      <div
        className="bubble-drift-b absolute top-[22%] -left-24 h-[300px] w-[300px] sm:h-[420px] sm:w-[420px] rounded-full border border-[rgba(255,252,247,0.50)]"
        style={{
          background:
            'radial-gradient(circle at 36% 32%, rgba(253,250,245,0.62) 0%, rgba(164,142,120,0.36) 52%, rgba(164,142,120,0) 78%)',
          boxShadow: 'inset 0 1px 0 rgba(255,253,250,0.66)',
        }}
      />
      <div
        className="bubble-drift-c hidden md:block absolute bottom-[12%] right-[16%] h-[260px] w-[260px] rounded-full border border-[rgba(255,252,247,0.52)]"
        style={{
          background:
            'radial-gradient(circle at 34% 30%, rgba(252,248,242,0.60) 0%, rgba(176,154,132,0.34) 56%, rgba(176,154,132,0) 78%)',
        }}
      />
    </div>
  );
}
