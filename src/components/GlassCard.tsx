import React, { useCallback, useEffect, useRef } from 'react';

export type GlassCardVariant = 'panel' | 'subtle' | 'pill' | 'bordered';

type GlassCardElement = 'div' | 'article' | 'section' | 'aside' | 'li';

export interface GlassCardProps extends React.HTMLAttributes<HTMLElement> {
  variant?: GlassCardVariant;
  /** Kept optional for compatibility; rendered cleanly with no viewfinder brackets. */
  corners?: boolean;
  /** Kept optional for compatibility; 3D tilt removed to prevent blurry hover text. */
  tilt?: boolean;
  /** Optional semantic tag override. */
  as?: GlassCardElement;
  children: React.ReactNode;
}

const VARIANT_CLASSES: Record<GlassCardVariant, string> = {
  panel: 'glass-panel rounded-[24px]',
  subtle:
    'rounded-[20px] border border-[rgba(255,252,247,0.52)] bg-[rgba(246,241,234,0.36)] backdrop-blur-[24px] [-webkit-backdrop-filter:blur(24px)_saturate(160%)] [backdrop-filter:blur(24px)_saturate(160%)] shadow-[inset_0_1px_0_rgba(255,253,250,0.72),0_14px_32px_-20px_rgba(30,27,24,0.18)]',
  pill: 'apple-glass-pill rounded-full',
  bordered:
    'rounded-[24px] border border-[rgba(255,252,247,0.68)] bg-[rgba(250,247,242,0.52)] backdrop-blur-[28px] [-webkit-backdrop-filter:blur(28px)_saturate(170%)] [backdrop-filter:blur(28px)_saturate(170%)] shadow-[var(--glass-shadow)]',
};

/**
 * Apple transparent-mode frosted glass panel with subtle cursor-tracked sheen.
 * Strictly avoids 3D perspective/rotate transforms and will-change: transform
 * so typography inside cards stays 100% razor-sharp at rest and on hover.
 */
export const GlassCard = React.forwardRef<HTMLElement, GlassCardProps>(
  function GlassCard(
    {
      variant = 'panel',
      corners: _corners,
      tilt: _tilt,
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
    const pendingRef = useRef<{ x: number; y: number } | null>(null);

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
      const payload = pendingRef.current;
      if (!el || !payload) return;
      el.style.setProperty('--mx', `${payload.x.toFixed(1)}px`);
      el.style.setProperty('--my', `${payload.y.toFixed(1)}px`);
    }, []);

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
          pendingRef.current = {
            x: event.clientX - rect.left,
            y: event.clientY - rect.top,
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
        if (localRef.current) {
          localRef.current.style.setProperty('--sheen-opacity', '0');
        }
        onPointerLeave?.(event);
      },
      [onPointerLeave]
    );

    const Tag = as as React.ElementType;

    return (
      <Tag
        ref={setRefs}
        className={`glass-card-surface ${VARIANT_CLASSES[variant]} ${className}`}
        style={style}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        {...rest}
      >
        <div className="relative z-[2] h-full w-full">{children}</div>
      </Tag>
    );
  }
);

export default GlassCard;
