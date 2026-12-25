import React, { useCallback, useEffect, useRef, useState } from 'react';

export type GlassCardVariant = 'panel' | 'subtle' | 'pill' | 'bordered';

type GlassCardElement = 'div' | 'article' | 'section' | 'aside' | 'li';

export interface GlassCardProps extends React.HTMLAttributes<HTMLElement> {
  variant?: GlassCardVariant;
  /** Alter-style hairline corner viewfinder brackets (neutral matte, zero neon). */
  corners?: boolean;
  /** Subtle GPU rotateX/rotateY micro-tilt driven by native OS cursor (<= 3.5deg). */
  tilt?: boolean;
  /** Optional semantic tag override. */
  as?: GlassCardElement;
  children: React.ReactNode;
}

const VARIANT_CLASSES: Record<GlassCardVariant, string> = {
  panel:
    'glass-panel rounded-[22px] border-[var(--border-hairline)]',
  subtle:
    'rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-glass-subtle)] backdrop-blur-[18px] [backdrop-filter:blur(18px)_saturate(165%)] [-webkit-backdrop-filter:blur(18px)_saturate(165%)] shadow-[var(--rim-specular),var(--card-shadow-sm)]',
  pill:
    'apple-glass-pill rounded-full',
  bordered:
    'rounded-[22px] border border-[var(--border-strong)] bg-[var(--bg-glass)] backdrop-blur-[22px] [backdrop-filter:blur(22px)_saturate(175%)] [-webkit-backdrop-filter:blur(22px)_saturate(175%)] shadow-[var(--glass-shadow)]',
};

const MAX_TILT_DEG = 3.2;

/**
 * Apple-style frosted translucent glass card connected to AI-Field-Guide's
 * blur(22px) saturate(175%) + specular top hairline material system.
 * Uses the native OS cursor exclusively to drive CSS custom properties (--mx, --my)
 * for a restrained matte specular sheen and optional <= 3.2deg GPU micro-tilt.
 */
export const GlassCard = React.forwardRef<HTMLElement, GlassCardProps>(
  function GlassCard(
    {
      variant = 'panel',
      corners = false,
      tilt = false,
      as = 'div',
      className = '',
      children,
      onPointerMove,
      onPointerEnter,
      onPointerLeave,
      style,
      ...rest
    },
    forwardedRef
  ) {
    const localRef = useRef<HTMLElement | null>(null);
    const rafRef = useRef<number | null>(null);
    const pendingEventRef = useRef<{ x: number; y: number; rx: number; ry: number } | null>(null);
    const [reducedMotion, setReducedMotion] = useState(false);

    useEffect(() => {
      if (typeof window === 'undefined' || !window.matchMedia) return;
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      const update = () => setReducedMotion(mq.matches);
      update();
      mq.addEventListener('change', update);
      return () => mq.removeEventListener('change', update);
    }, []);

    useEffect(() => {
      return () => {
        if (rafRef.current !== null) {
          window.cancelAnimationFrame(rafRef.current);
          rafRef.current = null;
        }
      };
    }, []);

    const setRefs = useCallback(
      (node: HTMLElement | null) => {
        localRef.current = node;
        if (typeof forwardedRef === 'function') {
          forwardedRef(node);
        } else if (forwardedRef) {
          (forwardedRef as React.MutableRefObject<HTMLElement | null>).current = node;
        }
      },
      [forwardedRef]
    );

    const flushPointer = useCallback(() => {
      rafRef.current = null;
      const el = localRef.current;
      const payload = pendingEventRef.current;
      if (!el || !payload) return;
      el.style.setProperty('--mx', `${payload.x.toFixed(1)}px`);
      el.style.setProperty('--my', `${payload.y.toFixed(1)}px`);
      if (tilt && !reducedMotion) {
        el.style.transform = `perspective(960px) rotateX(${payload.rx.toFixed(2)}deg) rotateY(${payload.ry.toFixed(2)}deg) translateZ(0)`;
      }
    }, [tilt, reducedMotion]);

    const handlePointerEnter = useCallback(
      (event: React.PointerEvent<HTMLElement>) => {
        if (event.pointerType !== 'touch' && localRef.current) {
          localRef.current.style.setProperty('--sheen-opacity', '1');
        }
        onPointerEnter?.(event);
      },
      [onPointerEnter]
    );

    const handlePointerMove = useCallback(
      (event: React.PointerEvent<HTMLElement>) => {
        if (event.pointerType !== 'touch' && localRef.current) {
          const rect = localRef.current.getBoundingClientRect();
          const x = event.clientX - rect.left;
          const y = event.clientY - rect.top;
          const nx = rect.width > 0 ? x / rect.width - 0.5 : 0;
          const ny = rect.height > 0 ? y / rect.height - 0.5 : 0;
          pendingEventRef.current = {
            x,
            y,
            rx: -ny * MAX_TILT_DEG * 2,
            ry: nx * MAX_TILT_DEG * 2,
          };
          if (rafRef.current === null) {
            rafRef.current = window.requestAnimationFrame(flushPointer);
          }
        }
        onPointerMove?.(event);
      },
      [flushPointer, onPointerMove]
    );

    const handlePointerLeave = useCallback(
      (event: React.PointerEvent<HTMLElement>) => {
        if (rafRef.current !== null) {
          window.cancelAnimationFrame(rafRef.current);
          rafRef.current = null;
        }
        const el = localRef.current;
        if (el) {
          el.style.setProperty('--sheen-opacity', '0');
          if (tilt) {
            el.style.transform = '';
          }
        }
        onPointerLeave?.(event);
      },
      [tilt, onPointerLeave]
    );

    const Tag = as as React.ElementType;

    return (
      <Tag
        ref={setRefs}
        className={`glass-card-surface ${VARIANT_CLASSES[variant]} ${corners ? 'viewfinder-corner' : ''} ${className}`}
        style={
          tilt && !reducedMotion
            ? { willChange: 'transform', ...style }
            : style
        }
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        {...rest}
      >
        {corners && (
          <>
            <span aria-hidden="true" className="viewfinder-bracket viewfinder-bracket-tl" />
            <span aria-hidden="true" className="viewfinder-bracket viewfinder-bracket-tr" />
            <span aria-hidden="true" className="viewfinder-bracket viewfinder-bracket-bl" />
            <span aria-hidden="true" className="viewfinder-bracket viewfinder-bracket-br" />
          </>
        )}
        <div className="relative z-[2] h-full w-full">{children}</div>
      </Tag>
    );
  }
);

export default GlassCard;
