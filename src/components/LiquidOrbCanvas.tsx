import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import type { ThemeMode } from '../data/kcgSiteData';

interface LiquidOrbCanvasProps {
  theme: ThemeMode;
  className?: string;
}

/**
 * Nocturno-inspired procedural 3D liquid obsidian & refractive chrome orb
 * with organic morphing rim caustics in KCG copper (#E0633C) and alpine cyan
 * (#3AA7D6). Automatically pauses off-screen via IntersectionObserver and
 * falls back to a crisp static glass sphere when reduced motion is enabled.
 */
export function LiquidOrbCanvas({ theme, className = '' }: LiquidOrbCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();
  const [inView, setInView] = useState(true);
  const pointerRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries.some((entry) => entry.isIntersecting)),
      { rootMargin: '140px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReduced) return;
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      const ny = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
      pointerRef.current.tx = Math.max(-1, Math.min(1, nx));
      pointerRef.current.ty = Math.max(-1, Math.min(1, ny));
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [prefersReduced]);

  useEffect(() => {
    if (prefersReduced || !inView) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const isDark = theme === 'dark';

    const drawBlobPath = (
      cx: number,
      cy: number,
      baseR: number,
      t: number,
      amp: number,
    ) => {
      const steps = 96;
      ctx.beginPath();
      for (let i = 0; i <= steps; i += 1) {
        const a = (i / steps) * Math.PI * 2;
        const w1 = Math.sin(a * 3 + t * 0.85) * amp;
        const w2 = Math.cos(a * 5 - t * 0.62) * (amp * 0.55);
        const w3 = Math.sin(a * 2 + t * 0.44) * (amp * 0.45);
        const r = baseR + w1 + w2 + w3;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
    };

    const startTime = performance.now();

    const render = (now: number) => {
      const t = (now - startTime) * 0.001;
      const p = pointerRef.current;
      p.x += (p.tx - p.x) * 0.04;
      p.y += (p.ty - p.y) * 0.04;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5 + p.x * 22;
      const cy = height * 0.5 + p.y * 16;
      const baseR = Math.min(width, height) * 0.34;
      const amp = baseR * 0.045;

      // Ambient diffused halo behind orb
      const halo = ctx.createRadialGradient(
        cx - baseR * 0.35,
        cy - baseR * 0.28,
        baseR * 0.1,
        cx,
        cy,
        baseR * 1.65,
      );
      if (isDark) {
        halo.addColorStop(0, 'rgba(224, 99, 60, 0.22)');
        halo.addColorStop(0.45, 'rgba(58, 167, 214, 0.18)');
        halo.addColorStop(1, 'rgba(10, 14, 18, 0)');
      } else {
        halo.addColorStop(0, 'rgba(224, 99, 60, 0.2)');
        halo.addColorStop(0.48, 'rgba(58, 167, 214, 0.18)');
        halo.addColorStop(1, 'rgba(246, 243, 236, 0)');
      }
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 1.65, 0, Math.PI * 2);
      ctx.fill();

      // Main liquid obsidian / pearl core
      ctx.save();
      drawBlobPath(cx, cy, baseR, t, amp);
      ctx.clip();

      const core = ctx.createRadialGradient(
        cx - baseR * 0.36 + p.x * 16,
        cy - baseR * 0.36 + p.y * 16,
        baseR * 0.08,
        cx,
        cy,
        baseR * 1.15,
      );
      if (isDark) {
        core.addColorStop(0, '#2a3744');
        core.addColorStop(0.32, '#111820');
        core.addColorStop(0.75, '#070a0e');
        core.addColorStop(1, '#1a242f');
      } else {
        core.addColorStop(0, '#ffffff');
        core.addColorStop(0.38, '#e8e4dc');
        core.addColorStop(0.78, '#c8d1d9');
        core.addColorStop(1, '#9fb0bf');
      }
      ctx.fillStyle = core;
      ctx.fillRect(0, 0, width, height);

      // Orbiting copper caustic pool
      const copX = cx + Math.cos(t * 0.65) * baseR * 0.56;
      const copY = cy + Math.sin(t * 0.52) * baseR * 0.42;
      const copper = ctx.createRadialGradient(
        copX,
        copY,
        baseR * 0.02,
        copX,
        copY,
        baseR * 0.92,
      );
      copper.addColorStop(0, isDark ? 'rgba(242, 132, 92, 0.72)' : 'rgba(224, 99, 60, 0.44)');
      copper.addColorStop(0.5, isDark ? 'rgba(224, 99, 60, 0.22)' : 'rgba(224, 99, 60, 0.14)');
      copper.addColorStop(1, 'rgba(224, 99, 60, 0)');
      ctx.globalCompositeOperation = isDark ? 'screen' : 'multiply';
      ctx.fillStyle = copper;
      ctx.fillRect(0, 0, width, height);

      // Orbiting alpine cyan caustic pool
      const alpX = cx - Math.cos(t * 0.55 + 1.1) * baseR * 0.58;
      const alpY = cy - Math.sin(t * 0.48 + 0.7) * baseR * 0.46;
      const alpine = ctx.createRadialGradient(
        alpX,
        alpY,
        baseR * 0.02,
        alpX,
        alpY,
        baseR * 0.96,
      );
      alpine.addColorStop(0, isDark ? 'rgba(100, 200, 240, 0.68)' : 'rgba(58, 167, 214, 0.4)');
      alpine.addColorStop(0.52, isDark ? 'rgba(58, 167, 214, 0.2)' : 'rgba(58, 167, 214, 0.12)');
      alpine.addColorStop(1, 'rgba(58, 167, 214, 0)');
      ctx.fillStyle = alpine;
      ctx.fillRect(0, 0, width, height);

      // Liquid chrome specular streak
      ctx.globalCompositeOperation = 'source-over';
      const spec = ctx.createLinearGradient(
        cx - baseR * 0.85,
        cy - baseR * 0.9,
        cx + baseR * 0.4,
        cy + baseR * 0.3,
      );
      spec.addColorStop(0, isDark ? 'rgba(255, 255, 255, 0.42)' : 'rgba(255, 255, 255, 0.85)');
      spec.addColorStop(0.28, isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.3)');
      spec.addColorStop(0.6, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = spec;
      ctx.beginPath();
      ctx.ellipse(
        cx - baseR * 0.28 + Math.sin(t * 0.5) * 8,
        cy - baseR * 0.34 + Math.cos(t * 0.4) * 6,
        baseR * 0.52,
        baseR * 0.24,
        -0.55,
        0,
        Math.PI * 2,
      );
      ctx.fill();

      ctx.restore();

      // Refractive crisp rim outline
      drawBlobPath(cx, cy, baseR, t, amp);
      const rim = ctx.createLinearGradient(
        cx - baseR,
        cy - baseR,
        cx + baseR,
        cy + baseR,
      );
      rim.addColorStop(0, isDark ? 'rgba(242, 132, 92, 0.58)' : 'rgba(255, 255, 255, 0.9)');
      rim.addColorStop(0.45, isDark ? 'rgba(255, 255, 255, 0.28)' : 'rgba(20, 23, 26, 0.16)');
      rim.addColorStop(1, isDark ? 'rgba(100, 200, 240, 0.55)' : 'rgba(58, 167, 214, 0.42)');
      ctx.strokeStyle = rim;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Fine orbital hairline ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.28 + Math.sin(t * 0.25) * 0.06);
      ctx.beginPath();
      ctx.ellipse(0, 0, baseR * 1.24, baseR * 0.38, 0, 0, Math.PI * 2);
      ctx.strokeStyle = isDark ? 'rgba(244, 247, 250, 0.14)' : 'rgba(20, 23, 26, 0.14)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [prefersReduced, inView, theme]);

  if (prefersReduced) {
    return (
      <div
        ref={containerRef}
        aria-hidden="true"
        className={`pointer-events-none flex items-center justify-center ${className}`}
      >
        <div
          className="h-[68%] w-[68%] rounded-full border"
          style={{
            borderColor:
              theme === 'dark'
                ? 'rgba(255,255,255,0.22)'
                : 'rgba(20,23,26,0.16)',
            background:
              theme === 'dark'
                ? 'radial-gradient(circle at 30% 28%, rgba(242,132,92,0.5) 0%, #10161c 42%, #080c10 72%, rgba(58,167,214,0.45) 100%)'
                : 'radial-gradient(circle at 30% 28%, #ffffff 0%, #ebe5da 48%, rgba(58,167,214,0.25) 85%, rgba(224,99,60,0.25) 100%)',
          }}
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <canvas ref={canvasRef} className="h-full w-full block" />
    </div>
  );
}
