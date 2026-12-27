import { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="tab"], input[type="range"], input[type="checkbox"], select';

/**
 * Apple VisionOS / Liquid-Glass moving cursor bubble for menus, tabs, and buttons.
 * - Desktop fine-pointer only; disabled on touch devices and prefers-reduced-motion.
 * - Glides smoothly as a small translucent glass pearl at rest.
 * - On hover over any menu link, tab, or button, morphs into a living, moving liquid-glass
 *   bubble that magnetically tracks your cursor, shifts a live specular highlight across the
 *   button/menu surface, and pulses a crisp liquid ripple on click.
 */
export function AppleCursorBubble() {
  const [enabled, setEnabled] = useState(false);
  const bubbleRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);
  const rippleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const el = bubbleRef.current;
    const sheenEl = sheenRef.current;
    const rippleEl = rippleRef.current;
    if (!el || !sheenEl || !rippleEl) return;

    let visible = false;
    let pressed = false;
    let targetX = -100;
    let targetY = -100;
    let targetW = 20;
    let targetH = 20;
    let targetRadius = 9999;
    let isLocked = false;
    let localPctX = 50;
    let localPctY = 50;

    let curX = -100;
    let curY = -100;
    let curW = 20;
    let curH = 20;
    let curRadius = 9999;
    let curPctX = 50;
    let curPctY = 50;
    let hoveredEl: HTMLElement | null = null;
    let rafId: number | null = null;

    const findInteractive = (node: EventTarget | null): HTMLElement | null => {
      if (!(node instanceof Element)) return null;
      const match = node.closest(INTERACTIVE_SELECTOR);
      if (!(match instanceof HTMLElement)) return null;
      const rect = match.getBoundingClientRect();
      // Keep crisp on menus, nav links, tabs, pills, and buttons (skip oversized full-card wrappers)
      if (rect.width > 440 || rect.height > 110) return null;
      return match;
    };

    const syncTarget = (clientX: number, clientY: number) => {
      if (hoveredEl && document.contains(hoveredEl)) {
        const rect = hoveredEl.getBoundingClientRect();
        const padX = 8;
        const padY = 5;
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        // Responsive Apple magnetic drift toward cursor inside the button/menu
        const driftX = (clientX - centerX) * 0.22;
        const driftY = (clientY - centerY) * 0.22;
        targetX = centerX + driftX;
        targetY = centerY + driftY;
        targetW = rect.width + padX * 2;
        targetH = rect.height + padY * 2;
        const cs = window.getComputedStyle(hoveredEl);
        const br = parseFloat(cs.borderTopLeftRadius) || 14;
        targetRadius = Math.min(9999, br + 6);
        localPctX = Math.max(0, Math.min(100, ((clientX - rect.left) / Math.max(1, rect.width)) * 100));
        localPctY = Math.max(0, Math.min(100, ((clientY - rect.top) / Math.max(1, rect.height)) * 100));
        isLocked = true;
      } else {
        targetX = clientX;
        targetY = clientY;
        targetW = 20;
        targetH = 20;
        targetRadius = 9999;
        localPctX = 50;
        localPctY = 50;
        isLocked = false;
      }
    };

    const tick = () => {
      const easePos = isLocked ? 0.22 : 0.28;
      curX += (targetX - curX) * easePos;
      curY += (targetY - curY) * easePos;
      curW += (targetW - curW) * 0.20;
      curH += (targetH - curH) * 0.20;
      curRadius += (targetRadius - curRadius) * 0.22;
      curPctX += (localPctX - curPctX) * 0.24;
      curPctY += (localPctY - curPctY) * 0.24;

      const scale = pressed ? 0.93 : 1;
      el.style.opacity = visible ? '1' : '0';
      el.style.width = `${curW.toFixed(1)}px`;
      el.style.height = `${curH.toFixed(1)}px`;
      el.style.borderRadius = `${Math.round(curRadius)}px`;
      el.style.transform = `translate3d(${(curX - curW / 2).toFixed(1)}px, ${(curY - curH / 2).toFixed(1)}px, 0) scale(${scale})`;
      el.dataset.locked = isLocked ? 'true' : 'false';

      // Move internal liquid specular highlight continuously as pointer glides across button/menu
      sheenEl.style.background = isLocked
        ? `radial-gradient(120px circle at ${curPctX.toFixed(1)}% ${curPctY.toFixed(1)}%, rgba(255, 250, 242, 0.36) 0%, rgba(212, 180, 131, 0.18) 42%, transparent 74%)`
        : 'radial-gradient(circle at 35% 30%, rgba(255, 250, 244, 0.55) 0%, rgba(212, 180, 131, 0.14) 55%, transparent 80%)';

      const settled =
        Math.abs(targetX - curX) < 0.2 &&
        Math.abs(targetY - curY) < 0.2 &&
        Math.abs(targetW - curW) < 0.2 &&
        Math.abs(targetH - curH) < 0.2 &&
        Math.abs(localPctX - curPctX) < 0.3 &&
        Math.abs(localPctY - curPctY) < 0.3;

      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const schedule = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      if (!visible) {
        visible = true;
        curX = e.clientX;
        curY = e.clientY;
      }
      hoveredEl = findInteractive(e.target);
      syncTarget(e.clientX, e.clientY);
      schedule();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pressed = true;
      // Trigger crisp expanding liquid ripple ring at click location
      rippleEl.style.left = `${e.clientX}px`;
      rippleEl.style.top = `${e.clientY}px`;
      rippleEl.classList.remove('apple-bubble-ripple-active');
      void rippleEl.offsetWidth;
      rippleEl.classList.add('apple-bubble-ripple-active');
      schedule();
    };

    const onPointerUp = () => {
      pressed = false;
      schedule();
    };

    const onLeave = () => {
      visible = false;
      hoveredEl = null;
      schedule();
    };

    const onScroll = () => {
      if (hoveredEl) {
        hoveredEl = null;
        isLocked = false;
        targetW = 20;
        targetH = 20;
        targetRadius = 9999;
        schedule();
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', onLeave, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('scroll', onScroll);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={bubbleRef}
        aria-hidden="true"
        data-locked="false"
        className="pointer-events-none fixed left-0 top-0 z-[90] overflow-hidden opacity-0 transition-[background-color,border-color,box-shadow,opacity] duration-200
          data-[locked=false]:bg-[rgba(212,180,131,0.14)]
          data-[locked=false]:border
          data-[locked=false]:border-[rgba(240,236,230,0.40)]
          data-[locked=false]:shadow-[inset_0_1px_0_rgba(255,255,255,0.40),0_4px_14px_rgba(0,0,0,0.35)]
          data-[locked=true]:bg-[rgba(240,236,230,0.09)]
          data-[locked=true]:border
          data-[locked=true]:border-[rgba(212,180,131,0.58)]
          data-[locked=true]:shadow-[inset_0_1px_1px_rgba(255,252,246,0.46),inset_0_-1px_2px_rgba(212,180,131,0.22),0_10px_32px_-8px_rgba(212,180,131,0.34)]
          data-[locked=true]:apple-bubble-hover-live"
        style={{
          WebkitBackdropFilter: 'blur(4px) saturate(165%)',
          backdropFilter: 'blur(4px) saturate(165%)',
        }}
      >
        {/* Live cursor-tracked liquid specular glare inside the bubble */}
        <div
          ref={sheenRef}
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
        />
        {/* Animated liquid shimmer sweep while hovering menus & buttons */}
        <div className="apple-bubble-shimmer pointer-events-none absolute inset-0 rounded-[inherit]" />
      </div>

      {/* Tactile Click Ripple Ring */}
      <div
        ref={rippleRef}
        aria-hidden="true"
        className="apple-bubble-ripple pointer-events-none fixed left-0 top-0 z-[89] h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(212,180,131,0.65)] opacity-0"
      />
    </>
  );
}
