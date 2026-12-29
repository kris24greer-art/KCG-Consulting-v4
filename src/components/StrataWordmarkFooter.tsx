import { useCallback, useEffect, useRef, useState } from 'react';

const LINES = ['KCG', 'CONSULTING'] as const;
const MAX_DIST = 260;

interface CachedLetter {
  el: HTMLSpanElement;
  cx: number;
  cy: number;
}

/**
 * Monumental interactive bottom wordmark ("KCG CONSULTING") inspired by Strata Voxel.
 * Native OS cursor drives a subtle frosted/metallic radial spotlight and lifts/tilts
 * individual letters in 3D space (perspective: 900px, zero neon glow).
 * Fully static under prefers-reduced-motion.
 */
export function StrataWordmarkFooter() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const letterRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const cachedRef = useRef<CachedLetter[]>([]);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const rafRef = useRef<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const cacheLetterCenters = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const cRect = container.getBoundingClientRect();
    cachedRef.current = letterRefs.current
      .filter((el): el is HTMLSpanElement => el !== null)
      .map((el) => {
        const r = el.getBoundingClientRect();
        return {
          el,
          cx: r.left - cRect.left + r.width * 0.5,
          cy: r.top - cRect.top + r.height * 0.5,
        };
      });
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const handleResize = () => {
      cachedRef.current = [];
    };
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.removeEventListener('resize', handleResize);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [reducedMotion]);

  const flush = useCallback(() => {
    rafRef.current = null;
    const container = containerRef.current;
    if (!container) return;
    const { x, y, active } = pointerRef.current;

    container.style.setProperty('--wm-x', `${x.toFixed(1)}px`);
    container.style.setProperty('--wm-y', `${y.toFixed(1)}px`);
    container.style.setProperty('--wm-spot', active ? '1' : '0');

    if (cachedRef.current.length === 0) {
      cacheLetterCenters();
    }

    for (let i = 0; i < cachedRef.current.length; i += 1) {
      const { el, cx, cy } = cachedRef.current[i];
      const baseColor =
        el.dataset.line === '0' ? 'rgba(244, 246, 248, 0.14)' : 'rgba(244, 246, 248, 0.06)';
      const baseStroke =
        el.dataset.line === '0'
          ? '1px rgba(244, 246, 248, 0.24)'
          : '1px rgba(244, 246, 248, 0.18)';

      if (!active) {
        el.style.transform = 'translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg)';
        el.style.color = baseColor;
        el.style.webkitTextStroke = baseStroke;
        continue;
      }
      const dx = x - cx;
      const dy = y - cy;
      const dist = Math.hypot(dx, dy);
      if (dist >= MAX_DIST) {
        el.style.transform = 'translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg)';
        el.style.color = baseColor;
        el.style.webkitTextStroke = baseStroke;
        continue;
      }

      const falloff = 1 - dist / MAX_DIST;
      const eased = falloff * falloff;
      const tz = eased * 32;
      const ty = -eased * 9;
      const rx = clampVal((-dy / MAX_DIST) * 20 * falloff, -18, 18);
      const ry = clampVal((dx / MAX_DIST) * 20 * falloff, -18, 18);
      el.style.transform = `translate3d(0, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      el.style.color =
        falloff > 0.45 ? 'rgba(244, 246, 248, 0.96)' : 'rgba(212, 114, 67, 0.72)';
      el.style.webkitTextStroke =
        falloff > 0.55 ? '1px rgba(212, 114, 67, 0.52)' : '1px rgba(244, 246, 248, 0.28)';
    }
  }, [cacheLetterCenters]);

  const handlePointerEnter = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType === 'touch') return;
    const container = containerRef.current;
    if (!container) return;
    cacheLetterCenters();
    const rect = container.getBoundingClientRect();
    pointerRef.current = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    };
    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(flush);
    }
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType === 'touch') return;
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    pointerRef.current = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    };
    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(flush);
    }
  };

  const handlePointerLeave = () => {
    if (reducedMotion) return;
    pointerRef.current.active = false;
    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(flush);
    }
  };

  let runningIndex = 0;

  return (
    <div
      ref={containerRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="KCG Consulting"
      className="relative w-full overflow-x-clip border-t border-white/10 pt-10 pb-8 sm:pt-14 sm:pb-12 select-none"
      style={{
        perspective: '900px',
      }}
    >
      {/* Subtle metallic/frosted radial spotlight (native OS cursor, zero neon glow) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: 'var(--wm-spot, 0)' as unknown as number,
          background:
            'radial-gradient(420px circle at var(--wm-x, 50%) var(--wm-y, 50%), rgba(244, 246, 248, 0.08), rgba(194, 94, 44, 0.045) 45%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center justify-center px-3 sm:px-6 text-center">
        {LINES.map((word, lineIdx) => (
          <div
            key={word}
            aria-hidden="true"
            className={`font-display font-extrabold leading-[0.88] tracking-[-0.045em] uppercase flex items-center justify-center ${
              lineIdx === 0
                ? 'text-[clamp(3.6rem,18vw,13.5rem)]'
                : 'text-[clamp(2.05rem,11.1vw,9.2rem)] mt-1 sm:mt-2'
            }`}
            style={{
              transformStyle: 'preserve-3d',
            }}
          >
            {word.split('').map((char) => {
              const idx = runningIndex;
              runningIndex += 1;
              return (
                <span
                  key={`${word}-${idx}`}
                  data-line={lineIdx}
                  ref={(el) => {
                    letterRefs.current[idx] = el;
                  }}
                  className="inline-block will-change-transform"
                  style={{
                    color: lineIdx === 0 ? 'rgba(244, 246, 248, 0.14)' : 'rgba(244, 246, 248, 0.06)',
                    WebkitTextStroke:
                      lineIdx === 0
                        ? '1px rgba(244, 246, 248, 0.24)'
                        : '1px rgba(244, 246, 248, 0.18)',
                    transition:
                      'transform 360ms cubic-bezier(0.22, 1, 0.36, 1), color 260ms ease, -webkit-text-stroke 260ms ease',
                  }}
                >
                  {char}
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

function clampVal(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}
