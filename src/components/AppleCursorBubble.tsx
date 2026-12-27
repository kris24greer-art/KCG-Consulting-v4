import { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR =
  'header nav a, [role="tablist"] [role="tab"], header a.glass-sheen, main a.glass-sheen, main button.glass-sheen, main a.apple-glass-pill, main button.apple-glass-pill, footer a, footer button';

/**
 * Apple liquid-glass menu & button frame bubble (NO custom cursor dot).
 * - Normal native OS cursor stays untouched everywhere.
 * - Completely hidden on empty space; appears ONLY when hovering a menu item,
 *   tab, or button, and glides smoothly button-to-button as you sweep across them
 *   with live specular glare, liquid shimmer, and a tactile click ripple.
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

    let isLocked = false;
    let hasSnappedOnce = false;
    let pressed = false;
    let targetX = 0;
    let targetY = 0;
    let targetW = 0;
    let targetH = 0;
    let targetRadius = 9999;
    let localPctX = 50;
    let localPctY = 50;

    let curX = 0;
    let curY = 0;
    let curW = 0;
    let curH = 0;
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
      if (rect.width > 440 || rect.height > 96 || rect.width < 12) return null;
      return match;
    };

    const syncTarget = (clientX: number, clientY: number) => {
      if (hoveredEl && document.contains(hoveredEl)) {
        const rect = hoveredEl.getBoundingClientRect();
        const padX = 5;
        const padY = 4;
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const driftX = (clientX - centerX) * 0.12;
        const driftY = (clientY - centerY) * 0.12;

        targetX = centerX + driftX;
        targetY = centerY + driftY;
        targetW = rect.width + padX * 2;
        targetH = rect.height + padY * 2;
        const cs = window.getComputedStyle(hoveredEl);
        const br = parseFloat(cs.borderTopLeftRadius) || 14;
        targetRadius = Math.min(9999, br + 4);
        localPctX = Math.max(0, Math.min(100, ((clientX - rect.left) / Math.max(1, rect.width)) * 100));
        localPctY = Math.max(0, Math.min(100, ((clientY - rect.top) / Math.max(1, rect.height)) * 100));

        // If entering fresh from empty space, spawn directly at the button so it doesn't fly in from offscreen
        if (!isLocked) {
          curX = targetX;
          curY = targetY;
          curW = targetW;
          curH = targetH;
          curRadius = targetRadius;
          curPctX = localPctX;
          curPctY = localPctY;
          hasSnappedOnce = true;
        }
        isLocked = true;
      } else {
        isLocked = false;
      }
    };

    const tick = () => {
      if (hasSnappedOnce) {
        curX += (targetX - curX) * 0.24;
        curY += (targetY - curY) * 0.24;
        curW += (targetW - curW) * 0.22;
        curH += (targetH - curH) * 0.22;
        curRadius += (targetRadius - curRadius) * 0.24;
        curPctX += (localPctX - curPctX) * 0.25;
        curPctY += (localPctY - curPctY) * 0.25;

        const scale = pressed ? 0.96 : isLocked ? 1 : 0.94;
        el.style.opacity = isLocked ? '1' : '0';
        el.style.width = `${curW.toFixed(1)}px`;
        el.style.height = `${curH.toFixed(1)}px`;
        el.style.borderRadius = `${Math.round(curRadius)}px`;
        el.style.transform = `translate3d(${(curX - curW / 2).toFixed(1)}px, ${(curY - curH / 2).toFixed(1)}px, 0) scale(${scale})`;
        el.dataset.locked = isLocked ? 'true' : 'false';

        sheenEl.style.background = `radial-gradient(120px circle at ${curPctX.toFixed(1)}% ${curPctY.toFixed(1)}%, rgba(255, 250, 242, 0.34) 0%, rgba(212, 180, 131, 0.16) 44%, transparent 74%)`;
      }

      const settled =
        !isLocked ||
        (Math.abs(targetX - curX) < 0.2 &&
          Math.abs(targetY - curY) < 0.2 &&
          Math.abs(targetW - curW) < 0.2 &&
          Math.abs(targetH - curH) < 0.2 &&
          Math.abs(localPctX - curPctX) < 0.3 &&
          Math.abs(localPctY - curPctY) < 0.3);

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
      const nextEl = findInteractive(e.target);
      if (nextEl !== hoveredEl || nextEl !== null) {
        hoveredEl = nextEl;
        syncTarget(e.clientX, e.clientY);
        schedule();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !isLocked) return;
      pressed = true;
      rippleEl.style.left = `${e.clientX}px`;
      rippleEl.style.top = `${e.clientY}px`;
      rippleEl.classList.remove('apple-bubble-ripple-active');
      void rippleEl.offsetWidth;
      rippleEl.classList.add('apple-bubble-ripple-active');
      schedule();
    };

    const onPointerUp = () => {
      if (!pressed) return;
      pressed = false;
      schedule();
    };

    const onLeave = () => {
      hoveredEl = null;
      isLocked = false;
      schedule();
    };

    const onScroll = () => {
      if (hoveredEl || isLocked) {
        hoveredEl = null;
        isLocked = false;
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
        className="pointer-events-none fixed left-0 top-0 z-[90] overflow-hidden opacity-0 transition-[opacity,border-color,box-shadow] duration-200
          bg-[rgba(240,236,230,0.08)]
          border border-[rgba(212,180,131,0.52)]
          shadow-[inset_0_1px_1px_rgba(255,252,246,0.44),inset_0_-1px_2px_rgba(212,180,131,0.20),0_10px_30px_-8px_rgba(212,180,131,0.32)]"
        style={{
          WebkitBackdropFilter: 'blur(4px) saturate(165%)',
          backdropFilter: 'blur(4px) saturate(165%)',
        }}
      >
        <div
          ref={sheenRef}
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
        />
        <div className="apple-bubble-shimmer pointer-events-none absolute inset-0 rounded-[inherit]" />
      </div>

      <div
        ref={rippleRef}
        aria-hidden="true"
        className="apple-bubble-ripple pointer-events-none fixed left-0 top-0 z-[89] h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(212,180,131,0.65)] opacity-0"
      />
    </>
  );
}
