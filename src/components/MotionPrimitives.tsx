import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const KCG_EASE = [0.16, 1, 0.3, 1] as const;

export const BUBBLE_SPRING = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 32,
  mass: 0.8,
};

export const LIFT_SPRING = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 25,
};

interface EditorialRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Curtain reveal with subtle optical focus-pull.
 * Falls back to instant visible display under prefers-reduced-motion.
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
        initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, amount: 0.16 }}
        transition={{ duration: 0.65, delay, ease: KCG_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface OpticalRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Afterscroll optical depth-of-field reveal: blur-to-sharp entrance with gentle scale.
 */
export function OpticalReveal({
  children,
  delay = 0,
  className = '',
}: OpticalRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.985, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.7, delay, ease: KCG_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface GlassTiltCardProps {
  children: ReactNode;
  className?: string;
  accent?: 'copper' | 'alpine' | 'neutral';
  maxTilt?: number;
}

/**
 * Orbital pointer-reactive frosted Apple glass card with subtle 3D tilt
 * and cursor-tracked specular radial highlight. Skips pointer math on touch
 * pointers or when prefers-reduced-motion is active.
 */
export function GlassTiltCard({
  children,
  className = '',
  accent = 'neutral',
  maxTilt = 4.5,
}: GlassTiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [canHover, setCanHover] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setCanHover(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!canHover || prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    const ry = (px - 0.5) * 2 * maxTilt;
    const rx = (0.5 - py) * 2 * maxTilt;
    setTilt({ rx, ry, gx: px * 100, gy: py * 100, active: true });
  };

  const handlePointerLeave = () => {
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
  };

  const glowColor =
    accent === 'alpine'
      ? 'rgba(58, 167, 214, 0.22)'
      : accent === 'copper'
        ? 'rgba(224, 99, 60, 0.22)'
        : 'rgba(255, 255, 255, 0.14)';

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        canHover && !prefersReduced
          ? {
              transform: `perspective(1000px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translate3d(0, ${tilt.active ? '-3px' : '0px'}, 0)`,
              transition: tilt.active
                ? 'transform 140ms ease-out, border-color 220ms ease, box-shadow 260ms ease'
                : 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1), border-color 220ms ease, box-shadow 260ms ease',
            }
          : undefined
      }
      className={`apple-glass-card relative overflow-hidden ${className}`}
    >
      {canHover && !prefersReduced && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${tilt.gx}% ${tilt.gy}%, ${glowColor}, transparent 62%)`,
          }}
        />
      )}
      {children}
    </div>
  );
}

interface ViewfinderCornersProps {
  className?: string;
}

/**
 * Alter-inspired 1px architectural corner viewfinder brackets.
 */
export function ViewfinderCorners({ className = '' }: ViewfinderCornersProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
    >
      <span
        className="absolute top-3 left-3 h-4 w-4 border-t border-l"
        style={{ borderColor: 'var(--viewfinder-stroke)' }}
      />
      <span
        className="absolute top-3 right-3 h-4 w-4 border-t border-r"
        style={{ borderColor: 'var(--viewfinder-stroke)' }}
      />
      <span
        className="absolute bottom-3 left-3 h-4 w-4 border-b border-l"
        style={{ borderColor: 'var(--viewfinder-stroke)' }}
      />
      <span
        className="absolute bottom-3 right-3 h-4 w-4 border-b border-r"
        style={{ borderColor: 'var(--viewfinder-stroke)' }}
      />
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
        className="h-[1px] w-10 origin-left bg-gradient-to-r from-[#E0633C] to-[#3AA7D6] shrink-0"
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
  variant?: 'hero' | 'contact' | 'pricing' | 'capabilities';
}

/**
 * Slow-drifting translucent copper, alpine, and pearl refractive bokeh spheres
 * delivering quiet depth behind frosted glass cards.
 */
export function AmbientGlassBubbles({
  variant = 'hero',
}: AmbientGlassBubblesProps) {
  if (variant === 'capabilities') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="bubble-drift-a absolute -top-20 left-[12%] h-[340px] w-[340px] rounded-full opacity-50 dark:opacity-38"
          style={{
            background:
              'radial-gradient(circle at 34% 34%, rgba(224,99,60,0.34) 0%, rgba(224,99,60,0.08) 46%, transparent 74%)',
            filter: 'blur(8px)',
          }}
        />
        <div
          className="bubble-drift-b absolute bottom-0 right-[10%] h-[380px] w-[380px] rounded-full opacity-45 dark:opacity-35"
          style={{
            background:
              'radial-gradient(circle at 40% 38%, rgba(58,167,214,0.34) 0%, rgba(58,167,214,0.07) 48%, transparent 74%)',
            filter: 'blur(10px)',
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
          className="bubble-drift-a absolute -top-24 -right-16 h-80 w-80 rounded-full opacity-50 dark:opacity-34"
          style={{
            background:
              'radial-gradient(circle at 35% 35%, rgba(224,99,60,0.36) 0%, rgba(224,99,60,0.09) 48%, transparent 74%)',
            filter: 'blur(6px)',
          }}
        />
        <div
          className="bubble-drift-b absolute -bottom-24 left-8 h-80 w-80 rounded-full opacity-45 dark:opacity-32"
          style={{
            background:
              'radial-gradient(circle at 40% 40%, rgba(58,167,214,0.32) 0%, rgba(58,167,214,0.07) 52%, transparent 76%)',
            filter: 'blur(8px)',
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
          className="bubble-drift-c absolute top-20 left-[6%] h-72 w-72 rounded-full opacity-45 dark:opacity-32"
          style={{
            background:
              'radial-gradient(circle at 32% 32%, rgba(58,167,214,0.30) 0%, rgba(58,167,214,0.06) 46%, transparent 74%)',
            filter: 'blur(8px)',
          }}
        />
        <div
          className="bubble-drift-b absolute bottom-20 right-[6%] h-80 w-80 rounded-full opacity-45 dark:opacity-34"
          style={{
            background:
              'radial-gradient(circle at 35% 35%, rgba(224,99,60,0.30) 0%, rgba(224,99,60,0.07) 48%, transparent 74%)',
            filter: 'blur(8px)',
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
        className="bubble-drift-a absolute -top-24 left-[-60px] h-[420px] w-[420px] rounded-full opacity-55 dark:opacity-42"
        style={{
          background:
            'radial-gradient(circle at 32% 32%, rgba(224,99,60,0.36) 0%, rgba(224,99,60,0.09) 46%, transparent 74%)',
          filter: 'blur(10px)',
        }}
      />
      <div
        className="bubble-drift-b absolute top-16 right-[-80px] h-[460px] w-[460px] rounded-full opacity-50 dark:opacity-40"
        style={{
          background:
            'radial-gradient(circle at 38% 32%, rgba(58,167,214,0.36) 0%, rgba(58,167,214,0.09) 48%, transparent 74%)',
          filter: 'blur(12px)',
        }}
      />
      <div
        className="bubble-drift-c absolute bottom-[18%] left-[42%] h-[320px] w-[320px] rounded-full opacity-40 dark:opacity-26"
        style={{
          background:
            'radial-gradient(circle at 40% 35%, rgba(255,255,255,0.45) 0%, rgba(58,167,214,0.12) 48%, transparent 76%)',
          filter: 'blur(12px)',
        }}
      />
    </div>
  );
}
