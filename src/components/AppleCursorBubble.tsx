import { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="tab"], input[type="range"], input[type="checkbox"], select';

/**
 * Apple iPadOS / VisionOS-style interactive liquid-glass cursor bubble.
 * - Desktop fine-pointer only; completely disabled on touch devices and prefers-reduced-motion.
 * - Morphs cleanly from a whisper-quiet 18px glass dot into a magnetic translucent bubble
 *   hugging hovered menu links, tabs, and buttons with specular highlight and tactile click compress.
 * - Rendered as a fixed pointer-events:none layer so typography is never blurred.
 */
export function AppleCursorBubble() {
  const [enabled, setEnabled] = useState(false);
  const bubbleRef = useRef<HTMLDivElement | null>(null);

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
    if (!el) return;

    let visible = false;
    let pressed = false;
    let targetX = -100;
    let targetY = -100;
    let targetW = 18;
    let targetH = 18;
    let targetRadius = 9999;
    let isLocked = false;

    let curX = -100;
    let curY = -100;
    let curW = 18;
    let curH = 18;
    let curRadius = 9999;
    let hoveredEl: HTMLElement | null = null;
    let rafId: number | null = null;

    const findInteractive = (node: EventTarget | null): HTMLElement | null => {
      if (!(node instanceof Element)) return null;
      const match = node.closest(INTERACTIVE_SELECTOR);
      if (!(match instanceof HTMLElement)) return null;
      const rect = match.getBoundingClientRect();
      // Skip giant full-width cards so the bubble stays crisp on menus, tabs, and buttons
      if (rect.width > 420 || rect.height > 110) return null;
      return match;
    };

    const syncTarget = (clientX: number, clientY: number) => {
      if (hoveredEl && document.contains(hoveredEl)) {
        const rect = hoveredEl.getBoundingClientRect();
        const padX = 6;
        const padY = 4;
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        // Subtle Apple magnetic drift toward cursor inside the control
        const driftX = (clientX - centerX) * 0.14;
        const driftY = (clientY - centerY) * 0.14;
        targetX = centerX + driftX;
        targetY = centerY + driftY;
        targetW = rect.width + padX * 2;
        targetH = rect.height + padY * 2;
        const cs = window.getComputedStyle(hoveredEl);
        const br = parseFloat(cs.borderTopLeftRadius) || 12;
        targetRadius = Math.min(9999, br + 4);
        isLocked = true;
      } else {
        targetX = clientX;
        targetY = clientY;
        targetW = 18;
        targetH = 18;
        targetRadius = 9999;
        isLocked = false;
      }
    };

    const tick = () => {
      const ease = isLocked ? 0.24 : 0.28;
      curX += (targetX - curX) * ease;
      curY += (targetY - curY) * ease;
      curW += (targetW - curW) * 0.22;
      curH += (targetH - curH) * 0.22;
      curRadius += (targetRadius - curRadius) * 0.24;

      const scale = pressed ? 0.94 : 1;
      el.style.opacity = visible ? '1' : '0';
      el.style.width = `${curW.toFixed(1)}px`;
      el.style.height = `${curH.toFixed(1)}px`;
      el.style.borderRadius = `${Math.round(curRadius)}px`;
      el.style.transform = `translate3d(${(curX - curW / 2).toFixed(1)}px, ${(curY - curH / 2).toFixed(1)}px, 0) scale(${scale})`;
      el.dataset.locked = isLocked ? 'true' : 'false';

      const settled =
        Math.abs(targetX - curX) < 0.2 &&
        Math.abs(targetY - curY) < 0.2 &&
        Math.abs(targetW - curW) < 0.2 &&
        Math.abs(targetH - curH) < 0.2;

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

    const onPointerDown = () => {
      pressed = true;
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
        targetW = 18;
        targetH = 18;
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
    <div
      ref={bubbleRef}
      aria-hidden="true"
      data-locked="false"
      className="pointer-events-none fixed left-0 top-0 z-[90] opacity-0 transition-[background-color,border-color,box-shadow,opacity] duration-200
        data-[locked=false]:bg-[rgba(212,180,131,0.16)]
        data-[locked=false]:border
        data-[locked=false]:border-[rgba(240,236,230,0.34)]
        data-[locked=false]:shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]
        data-[locked=true]:bg-[rgba(212,180,131,0.12)]
        data-[locked=true]:border
        data-[locked=true]:border-[rgba(212,180,131,0.42)]
        data-[locked=true]:shadow-[inset_0_1px_0_rgba(255,250,244,0.30),0_8px_28px_-10px_rgba(212,180,131,0.28)]"
      style={{
        WebkitBackdropFilter: 'blur(3px) saturate(140%)',
        backdropFilter: 'blur(3px) saturate(140%)',
      }}
    />
  );
}
