import { useCallback, useEffect, useRef, useState } from 'react';
import { GlassCard } from './GlassCard';

/**
 * Drop-in activation for Colab 4K motion frames (KCG_Main_Site_4K_Motion_Frames.ipynb):
 * 1. Pull rendered folder `KCG_Site_4K_Frames/` into `public/media/frames/` so files sit at:
 *      public/media/frames/manifest.json
 *      public/media/frames/<sceneId>/0001.webp ... NNNN.webp
 *      public/media/frames/<sceneId>-poster.webp
 * 2. Flip `MOTION_FRAMES_MANIFEST_READY = true` below.
 * Until then, ZERO fetch requests are issued so there are ZERO 404 console errors,
 * and a high-craft matte architectural HiDPI <canvas> sweep renders seamlessly.
 */
export const MOTION_FRAMES_MANIFEST_READY = true;

export interface MotionFrameSceneManifest {
  count: number;
  width: number;
  height?: number;
  ext: string;
  pad?: number;
  startIndex?: number;
  fps?: number;
  poster?: string | null;
  posterJpg?: string | null;
  previewMp4?: string | null;
}

export type MotionFramesManifest = Record<string, MotionFrameSceneManifest>;

export interface MotionFramesShowcaseProps {
  id?: string;
  theme?: 'dark' | 'light';
  className?: string;
}

// Critically-damped scrub spring constants matched verbatim to AI-Field-Guide/src/utils/scrollMath.ts
const CANVAS_SPRING_STIFFNESS = 42;
const CANVAS_SPRING_DAMPING = 13.2;
const PRELOAD_CONCURRENCY = 10;
const PASS_2_STRIDE = 4;
const PROCEDURAL_FRAME_COUNT = 120;

interface SceneMeta {
  id: string;
  label: string;
  caption: string;
}

const DEFAULT_SCENES: SceneMeta[] = [
  {
    id: 'obsidian-strata',
    label: 'Obsidian Strata',
    caption: 'Stepped Rogue Valley basalt relief swept under low directional studio key lighting.',
  },
  {
    id: 'frosted-monolith',
    label: 'Frosted Monolith',
    caption: 'Layered architectural glass planes rotating quietly along a calibrated depth axis.',
  },
];

const HAS_MANIFEST_FILE = MOTION_FRAMES_MANIFEST_READY;

interface FolderCacheEntry {
  frames: Array<HTMLImageElement | null>;
  listeners: Set<() => void>;
  loadedStep: number;
  loadingStep: number;
  unavailable: boolean;
}

const FRAME_CACHE = new Map<string, FolderCacheEntry>();

function clamp(value: number, min: number, max: number): number {
  return value < min ? min : value > max ? max : value;
}

function stepCanvasSpringProgress(
  current: number,
  target: number,
  velocity: number,
  dtSeconds: number
): { progress: number; velocity: number; settled: boolean } {
  const safeTarget = clamp(target, 0, 1);
  const safeDt = clamp(dtSeconds, 0.001, 0.05);
  const subSteps = Math.max(1, Math.ceil(safeDt / 0.008));
  const subDt = safeDt / subSteps;

  let pos = clamp(current, 0, 1);
  let vel = Number.isFinite(velocity) ? velocity : 0;

  for (let i = 0; i < subSteps; i++) {
    const accel = -CANVAS_SPRING_STIFFNESS * (pos - safeTarget) - CANVAS_SPRING_DAMPING * vel;
    vel += accel * subDt;
    pos += vel * subDt;
  }

  pos = clamp(pos, 0, 1);

  if (Math.abs(safeTarget - pos) < 0.00025 && Math.abs(vel) < 0.003) {
    return { progress: safeTarget, velocity: 0, settled: true };
  }
  return { progress: pos, velocity: vel, settled: false };
}

function buildFrameUrl(sceneId: string, zeroBasedIdx: number, meta: MotionFrameSceneManifest): string {
  const startIndex = meta.startIndex ?? 1;
  const pad = meta.pad ?? 4;
  const num = String(zeroBasedIdx + startIndex).padStart(pad, '0');
  return `/media/frames/${sceneId}/${num}.${meta.ext}`;
}

function buildProgressiveLoadPlan(
  frameCount: number,
  stride: number,
  step: number
): { pass1: number[]; pass2: number[]; pass3: number[] } {
  const pass1: number[] = frameCount > 0 ? [0] : [];
  const pass2: number[] = [];
  const pass3: number[] = [];
  const safeStride = Math.max(1, stride);
  const safeStep = Math.max(1, step);

  for (let i = safeStep; i < frameCount; i += safeStep) {
    if (i % safeStride === 0) {
      pass2.push(i);
    } else {
      pass3.push(i);
    }
  }
  return { pass1, pass2, pass3 };
}

function findNearestLoadedFrameIndex(
  targetIndex: number,
  isLoaded: (idx: number) => boolean,
  frameCount: number
): number {
  if (isLoaded(targetIndex)) return targetIndex;
  for (let offset = 1; offset < frameCount; offset++) {
    const prev = targetIndex - offset;
    if (prev >= 0 && isLoaded(prev)) return prev;
    const next = targetIndex + offset;
    if (next < frameCount && isLoaded(next)) return next;
  }
  return -1;
}

function loadFrameImage(url: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (img.naturalWidth <= 0 || img.naturalHeight <= 0) {
        resolve(null);
        return;
      }
      if (typeof img.decode === 'function') {
        img
          .decode()
          .then(() => resolve(img))
          .catch(() => resolve(img));
      } else {
        resolve(img);
      }
    };
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

function getOrCreateCacheEntry(sceneId: string, count: number): FolderCacheEntry {
  let entry = FRAME_CACHE.get(sceneId);
  if (!entry) {
    entry = {
      frames: new Array<HTMLImageElement | null>(count).fill(null),
      listeners: new Set(),
      loadedStep: Number.POSITIVE_INFINITY,
      loadingStep: Number.POSITIVE_INFINITY,
      unavailable: false,
    };
    FRAME_CACHE.set(sceneId, entry);
  } else if (entry.frames.length < count) {
    const prevLen = entry.frames.length;
    entry.frames.length = count;
    entry.frames.fill(null, prevLen);
  }
  return entry;
}

async function ensureScenePreloaded(
  sceneId: string,
  meta: MotionFrameSceneManifest,
  step: number
): Promise<void> {
  const count = Math.max(1, Math.floor(meta.count));
  const entry = getOrCreateCacheEntry(sceneId, count);
  if (entry.unavailable || entry.loadedStep <= step || entry.loadingStep <= step) return;
  entry.loadingStep = step;

  const plan = buildProgressiveLoadPlan(count, PASS_2_STRIDE, step);
  const notifyAll = () => entry.listeners.forEach((fn) => fn());

  const loadBatch = async (indices: number[]) => {
    const missing = indices.filter((idx) => !entry.frames[idx]);
    for (let i = 0; i < missing.length; i += PRELOAD_CONCURRENCY) {
      const batch = missing.slice(i, i + PRELOAD_CONCURRENCY);
      await Promise.all(
        batch.map(async (idx) => {
          const img = await loadFrameImage(buildFrameUrl(sceneId, idx, meta));
          if (!img) return;
          entry.frames[idx] = img;
          notifyAll();
        })
      );
    }
  };

  const first = plan.pass1[0];
  if (first === undefined) return;
  if (!entry.frames[first]) {
    const img = await loadFrameImage(buildFrameUrl(sceneId, first, meta));
    if (!img) {
      entry.unavailable = true;
      entry.loadingStep = Number.POSITIVE_INFINITY;
      return;
    }
    entry.frames[first] = img;
    notifyAll();
  }

  await loadBatch(plan.pass2);
  await loadBatch(plan.pass3);
  entry.loadedStep = Math.min(entry.loadedStep, step);
}

/**
 * Draws the matte architectural HiDPI procedural preview canvas used cleanly
 * before Colab 4K WebP frames are dropped into public/media/frames/.
 */
function drawProceduralArchitecturalScene(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  progress: number,
  sceneId: string,
  isDark: boolean
): void {
  const bg = isDark ? '#080B0F' : '#EAE6DD';
  ctx.globalAlpha = 1;
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle architectural drafting horizon ticks
  ctx.strokeStyle = isDark ? 'rgba(244, 246, 248, 0.055)' : 'rgba(20, 22, 25, 0.06)';
  ctx.lineWidth = 1;
  const cols = 12;
  for (let c = 1; c < cols; c++) {
    const x = (width / cols) * c;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }

  const centerX = width * 0.5;
  const centerY = height * 0.54;

  if (sceneId === 'frosted-monolith') {
    // Rotating oblique architectural glass monolith slabs
    const slabCount = 7;
    const angleSweep = (progress - 0.5) * 0.58;
    const spread = width * (0.065 + progress * 0.032);

    for (let i = 0; i < slabCount; i++) {
      const norm = i / (slabCount - 1) - 0.5;
      const depth = 1 - Math.abs(norm) * 0.42;
      const px = centerX + norm * spread * 6.5 - (progress - 0.5) * width * 0.09;
      const py = centerY + Math.sin(norm * Math.PI * 1.4 + angleSweep * 3.1) * height * 0.055;
      const slabW = Math.min(width * 0.145, 220) * (0.85 + depth * 0.25);
      const slabH = height * (0.42 + (i % 3) * 0.075);
      const skew = Math.sin(angleSweep + norm * 0.45) * slabW * 0.32;

      ctx.save();
      ctx.translate(px, py);

      // Matte cast shadow plate
      ctx.fillStyle = isDark ? 'rgba(0, 0, 0, 0.36)' : 'rgba(20, 22, 25, 0.09)';
      ctx.beginPath();
      ctx.moveTo(-slabW * 0.42 + skew + 14, -slabH * 0.48 + 20);
      ctx.lineTo(slabW * 0.54 + skew + 14, -slabH * 0.42 + 20);
      ctx.lineTo(slabW * 0.44 - skew + 14, slabH * 0.48 + 20);
      ctx.lineTo(-slabW * 0.52 - skew + 14, slabH * 0.42 + 20);
      ctx.closePath();
      ctx.fill();

      // Frosted architectural glass monolith face
      const grad = ctx.createLinearGradient(-slabW * 0.5, -slabH * 0.5, slabW * 0.5, slabH * 0.5);
      if (isDark) {
        grad.addColorStop(0, `rgba(244, 246, 248, ${(0.11 + depth * 0.06).toFixed(3)})`);
        grad.addColorStop(0.5, `rgba(20, 27, 34, ${(0.72 + depth * 0.12).toFixed(3)})`);
        grad.addColorStop(1, `rgba(90, 143, 168, ${(0.16 + (i === 3 ? 0.12 : 0)).toFixed(3)})`);
      } else {
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.86)');
        grad.addColorStop(0.52, 'rgba(232, 227, 217, 0.68)');
        grad.addColorStop(1, 'rgba(63, 111, 133, 0.18)');
      }

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(-slabW * 0.45 + skew, -slabH * 0.5);
      ctx.lineTo(slabW * 0.55 + skew, -slabH * 0.43);
      ctx.lineTo(slabW * 0.45 - skew, slabH * 0.5);
      ctx.lineTo(-slabW * 0.55 - skew, slabH * 0.43);
      ctx.closePath();
      ctx.fill();

      // Crisp specular hairline edge rim (bronze highlight on focal monolith)
      const isFocal = i === 3;
      ctx.strokeStyle = isFocal
        ? isDark
          ? 'rgba(212, 114, 67, 0.65)'
          : 'rgba(180, 83, 36, 0.58)'
        : isDark
          ? 'rgba(255, 255, 255, 0.22)'
          : 'rgba(20, 22, 25, 0.18)';
      ctx.lineWidth = isFocal ? 1.6 : 1;
      ctx.stroke();

      // Top inner hairline rim highlight
      ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.34)' : 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-slabW * 0.45 + skew, -slabH * 0.5);
      ctx.lineTo(slabW * 0.55 + skew, -slabH * 0.43);
      ctx.stroke();

      ctx.restore();
    }
  } else {
    // Obsidian Strata: stepped matte basalt topographic slabs gliding past camera
    const layerCount = 14;
    const parallaxShift = (progress - 0.5) * width * 0.24;

    for (let i = 0; i < layerCount; i++) {
      const t = i / (layerCount - 1);
      const yBase = height * (0.19 + t * 0.68);
      const depthScale = 0.68 + t * 0.52;
      const shiftX = parallaxShift * (0.2 + t * 1.15);

      ctx.beginPath();
      const segs = 28;
      for (let s = 0; s <= segs; s++) {
        const u = s / segs;
        const x = u * (width + 180) - 90 + shiftX * 0.25;
        const wave1 = Math.sin(u * Math.PI * 2.6 + i * 0.48 + progress * 2.1) * height * 0.048;
        const wave2 = Math.cos(u * Math.PI * 5.2 - i * 0.35 + progress * 1.4) * height * 0.022;
        // Distinct flat Table Rock plateau shoulder
        const mesaPlateau = Math.exp(-Math.pow((u - (0.64 - progress * 0.16)) * 4.5, 2));
        const flatTop = Math.min(mesaPlateau * 1.25, 0.82) * height * 0.125 * depthScale;
        const rawY = yBase + wave1 + wave2 - flatTop;
        // Subtle architectural terrace quantizing
        const y = Math.round(rawY / 6) * 6;
        if (s === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.lineTo(width + 120, height + 60);
      ctx.lineTo(-120, height + 60);
      ctx.closePath();

      // Matte basalt / limestone tonal progression from far haze to rich foreground
      if (isDark) {
        const lum = Math.round(11 + t * 21);
        const blueBump = Math.round(t * 7);
        ctx.fillStyle = `rgb(${lum}, ${lum + 3}, ${lum + 6 + blueBump})`;
      } else {
        const lum = Math.round(234 - t * 34);
        ctx.fillStyle = `rgb(${lum}, ${lum - 4}, ${lum - 10})`;
      }
      ctx.fill();

      // Grazing bronze rim on select strata benches, slate hairline on others
      const isBronzeEdge = i === 5 || i === 9 || i === 12;
      ctx.strokeStyle = isBronzeEdge
        ? isDark
          ? `rgba(212, 114, 67, ${(0.28 + t * 0.42).toFixed(3)})`
          : `rgba(180, 83, 36, ${(0.24 + t * 0.36).toFixed(3)})`
        : isDark
          ? `rgba(90, 143, 168, ${(0.12 + t * 0.18).toFixed(3)})`
          : `rgba(63, 111, 133, ${(0.12 + t * 0.16).toFixed(3)})`;
      ctx.lineWidth = isBronzeEdge ? 1.5 : 1;
      ctx.stroke();
    }
  }

  // Subtle vertical horizon vignette so HUD typography reads crisply
  const vig = ctx.createLinearGradient(0, 0, 0, height);
  if (isDark) {
    vig.addColorStop(0, 'rgba(7, 8, 10, 0.42)');
    vig.addColorStop(0.25, 'rgba(7, 8, 10, 0.0)');
    vig.addColorStop(0.76, 'rgba(7, 8, 10, 0.06)');
    vig.addColorStop(1, 'rgba(7, 8, 10, 0.56)');
  } else {
    vig.addColorStop(0, 'rgba(244, 241, 234, 0.34)');
    vig.addColorStop(0.25, 'rgba(244, 241, 234, 0.0)');
    vig.addColorStop(0.76, 'rgba(244, 241, 234, 0.06)');
    vig.addColorStop(1, 'rgba(244, 241, 234, 0.44)');
  }
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, width, height);
}

/**
 * Scroll-choreographed 4K frame-sequence canvas showcase slot.
 * Consumes KCG_Site_4K_Frames manifest.json + 1-indexed 4-digit WebP sequences
 * using AI-Field-Guide's progressive 3-pass loader and critically-damped rAF spring.
 * Renders a matte architectural procedural <canvas> sweep with ZERO 404 console errors
 * until the Colab 4K frames are placed in public/media/frames/.
 */
export function MotionFramesShowcase({
  id = 'motion-showcase',
  theme,
  className = '',
}: MotionFramesShowcaseProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const frameBoxRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const frameReadoutRef = useRef<HTMLSpanElement | null>(null);

  const [manifest, setManifest] = useState<MotionFramesManifest | null>(null);
  const [activeSceneId, setActiveSceneId] = useState<string>(DEFAULT_SCENES[0].id);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [resolvedTheme, setResolvedTheme] = useState<'dark' | 'light'>(() => {
    if (theme) return theme;
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'dark';
  });

  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const velocityRef = useRef(0);
  const lastDrawnKeyRef = useRef('');
  const rafIdRef = useRef<number | null>(null);

  // Sync theme
  useEffect(() => {
    if (theme) {
      setResolvedTheme(theme);
      return;
    }
    if (typeof document === 'undefined') return;
    const sync = () => {
      setResolvedTheme(document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => observer.disconnect();
  }, [theme]);

  // Respect prefers-reduced-motion
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Fetch manifest.json once on mount when staged
  useEffect(() => {
    if (!HAS_MANIFEST_FILE) return;
    let cancelled = false;
    fetch('/media/frames/manifest.json')
      .then((res) => (res.ok ? (res.json() as Promise<MotionFramesManifest>) : null))
      .then((data) => {
        if (cancelled || !data) return;
        const keys = Object.keys(data);
        if (keys.length === 0) return;
        setManifest(data);
        setActiveSceneId((curr) => (data[curr] ? curr : keys[0]));
      })
      .catch(() => {
        // Stay gracefully on procedural fallback
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const activeManifest = manifest?.[activeSceneId] ?? null;
  const totalFrames = activeManifest ? Math.max(1, Math.floor(activeManifest.count)) : PROCEDURAL_FRAME_COUNT;
  const isDark = resolvedTheme === 'dark';

  const scenes: SceneMeta[] = manifest
    ? Object.keys(manifest).map((key) => {
        const match = DEFAULT_SCENES.find((s) => s.id === key);
        return (
          match ?? {
            id: key,
            label: key.replace(/-/g, ' ').replace(/\b\w/g, (m) => m.toUpperCase()),
            caption: '4K Cycles matte architectural motion frame sequence.',
          }
        );
      })
    : DEFAULT_SCENES;

  const activeSceneMeta = scenes.find((s) => s.id === activeSceneId) ?? scenes[0];

  const drawCanvas = useCallback(
    (force = false) => {
      const canvas = canvasRef.current;
      if (!canvas || canvas.width <= 0 || canvas.height <= 0) return;
      const ctx = canvas.getContext('2d', { alpha: true });
      if (!ctx) return;

      const progress = clamp(currentProgressRef.current, 0, 1);
      const frameIdx = Math.min(totalFrames - 1, Math.floor(progress * totalFrames));

      if (frameReadoutRef.current) {
        const displayNum = String(frameIdx + 1).padStart(3, '0');
        const totalStr = String(totalFrames).padStart(3, '0');
        frameReadoutRef.current.textContent = `${displayNum} / ${totalStr}`;
      }

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(0.01, progress).toFixed(4)})`;
      }

      // 1) Real 4K WebP frame-sequence mode when manifest is staged
      const entry = activeManifest ? FRAME_CACHE.get(activeSceneId) : undefined;
      if (activeManifest && !entry?.unavailable) {
        if (entry) {
          const nearest = findNearestLoadedFrameIndex(
            frameIdx,
            (idx) => Boolean(entry.frames[idx]),
            totalFrames
          );
          const key = `img:${activeSceneId}:${nearest}:${canvas.width}x${canvas.height}`;
          if (nearest !== -1 && (force || key !== lastDrawnKeyRef.current)) {
            const img = entry.frames[nearest];
            if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
              const imgAspect = img.naturalWidth / img.naturalHeight;
              const canvasAspect = canvas.width / canvas.height;
              let dw = canvas.width;
              let dh = canvas.height;
              let dx = 0;
              let dy = 0;
              if (imgAspect > canvasAspect) {
                dw = canvas.height * imgAspect;
                dx = (canvas.width - dw) / 2;
              } else {
                dh = canvas.width / imgAspect;
                dy = (canvas.height - dh) / 2;
              }
              ctx.imageSmoothingEnabled = true;
              ctx.imageSmoothingQuality = 'high';
              ctx.globalAlpha = 1;
              ctx.drawImage(img, dx, dy, dw, dh);
              lastDrawnKeyRef.current = key;
              return;
            }
          }
          if (nearest !== -1) return;
        }
        // Keep canvas transparent while frame 0001 decodes so crisp 4K poster <img> shows cleanly
        const clearKey = `clear:${activeSceneId}:${canvas.width}x${canvas.height}`;
        if (force || lastDrawnKeyRef.current !== clearKey) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          lastDrawnKeyRef.current = clearKey;
        }
        return;
      }

      // 2) High-craft procedural matte architectural fallback
      const procKey = `proc:${activeSceneId}:${isDark ? 'd' : 'l'}:${progress.toFixed(4)}:${canvas.width}x${canvas.height}`;
      if (!force && procKey === lastDrawnKeyRef.current) return;
      drawProceduralArchitecturalScene(ctx, canvas.width, canvas.height, progress, activeSceneId, isDark);
      lastDrawnKeyRef.current = procKey;
    },
    [activeManifest, activeSceneId, isDark, totalFrames]
  );

  // Progressive 3-pass WebP preload when real manifest is active
  useEffect(() => {
    if (!activeManifest || reducedMotion) return;
    const entry = getOrCreateCacheEntry(activeSceneId, totalFrames);
    const onLoad = () => drawCanvas(false);
    entry.listeners.add(onLoad);
    const step = typeof window !== 'undefined' && window.innerWidth < 768 ? 2 : 1;
    void ensureScenePreloaded(activeSceneId, activeManifest, step);
    return () => {
      entry.listeners.delete(onLoad);
    };
  }, [activeManifest, activeSceneId, totalFrames, reducedMotion, drawCanvas]);

  // Keep canvas sharply sized at min(devicePixelRatio, 2)
  useEffect(() => {
    const box = frameBoxRef.current;
    const canvas = canvasRef.current;
    if (!box || !canvas) return;

    const sync = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextW = Math.max(1, Math.round(box.clientWidth * dpr));
      const nextH = Math.max(1, Math.round(box.clientHeight * dpr));
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
        lastDrawnKeyRef.current = '';
        drawCanvas(true);
      }
    };

    sync();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(sync);
      ro.observe(box);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', sync, { passive: true });
    return () => window.removeEventListener('resize', sync);
  }, [drawCanvas, reducedMotion]);

  // Re-draw on theme or scene switch
  useEffect(() => {
    lastDrawnKeyRef.current = '';
    drawCanvas(true);
  }, [isDark, activeSceneId, drawCanvas]);

  // Scroll-linked critically-damped rAF spring scrubber pinned across sticky runway
  useEffect(() => {
    let lastTimestamp = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.004, (now - lastTimestamp) / 1000));
      lastTimestamp = now;

      if (reducedMotion) {
        currentProgressRef.current = targetProgressRef.current;
        velocityRef.current = 0;
        drawCanvas(false);
        rafIdRef.current = null;
        return;
      }

      const step = stepCanvasSpringProgress(
        currentProgressRef.current,
        targetProgressRef.current,
        velocityRef.current,
        dt
      );
      currentProgressRef.current = step.progress;
      velocityRef.current = step.velocity;
      drawCanvas(false);

      if (step.settled) {
        rafIdRef.current = null;
        return;
      }
      rafIdRef.current = window.requestAnimationFrame(loop);
    };

    const syncScroll = () => {
      const track = trackRef.current;
      if (!track) return;
      if (reducedMotion) {
        targetProgressRef.current = 0.28;
        currentProgressRef.current = 0.28;
        drawCanvas(true);
        return;
      }
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      targetProgressRef.current = clamp(-rect.top / scrollable, 0, 1);
      if (rafIdRef.current === null) {
        lastTimestamp = performance.now();
        rafIdRef.current = window.requestAnimationFrame(loop);
      }
    };

    syncScroll();
    window.addEventListener('scroll', syncScroll, { passive: true });
    window.addEventListener('resize', syncScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', syncScroll);
      window.removeEventListener('resize', syncScroll);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [reducedMotion, drawCanvas]);

  const jumpToProgress = (targetProgress: number) => {
    const track = trackRef.current;
    if (!track || reducedMotion) return;
    const rect = track.getBoundingClientRect();
    const trackTop = rect.top + window.scrollY;
    const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: trackTop + scrollable * clamp(targetProgress, 0, 1),
      behavior: 'smooth',
    });
  };

  const chapterStops = [
    { index: '01', label: 'Approach', progress: 0.02 },
    { index: '02', label: 'Ridge', progress: 0.5 },
    { index: '03', label: 'Elevation', progress: 0.98 },
  ];

  // Reduced-motion users get a clean, non-sticky poster card without a 300vh runway
  if (reducedMotion) {
    return (
      <section
        id={id}
        ref={trackRef}
        className={`relative w-full py-20 sm:py-28 bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-b border-[var(--border-hairline)] t-surface ${className}`}
        data-testid="motion-frames-showcase"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="font-mono-num text-xs font-semibold tracking-[0.06em] text-[var(--accent-ink)]">
                (01) — 4K Motion Architecture
              </p>
              <h2 className="mt-2 type-heading text-[var(--ink-primary)]">
                Built with architectural precision.
              </h2>
              <p className="mt-3 type-body text-[var(--ink-secondary)]">
                {activeSceneMeta.caption}
              </p>
            </div>

            {scenes.length > 1 && (
              <div
                role="tablist"
                aria-label="Motion frame scenes"
                className="apple-glass-track inline-flex items-center gap-1 rounded-full p-1 self-start md:self-auto"
              >
                {scenes.map((scene) => {
                  const selected = scene.id === activeSceneId;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveSceneId(scene.id)}
                      className={`rounded-full px-4 py-1.5 text-[13px] font-medium whitespace-nowrap cursor-pointer t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--slate-mineral)] ${
                        selected
                          ? 'bg-[var(--btn-contrast-bg)] text-[var(--btn-contrast-text)]'
                          : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {scene.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <GlassCard variant="panel" corners className="p-2.5 sm:p-3">
            <div
              ref={frameBoxRef}
              className="relative aspect-[16/9] w-full overflow-hidden rounded-[16px] bg-[var(--bg-surface)]"
            >
              {activeManifest?.poster && (
                <img
                  src={`/media/frames/${activeManifest.poster}`}
                  alt={`${activeSceneMeta.label} preview frame`}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}
              <canvas
                ref={canvasRef}
                role="img"
                aria-label={`${activeSceneMeta.label} architectural preview`}
                className="absolute inset-0 h-full w-full"
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2 pb-1 text-[13px] text-[var(--ink-muted)]">
              <span>
                {activeManifest
                  ? `${activeManifest.width}px master WebP sequence`
                  : 'Interactive preview · 4K Cycles master frames slot ready'}
              </span>
              <span className="font-mono-num text-[12px] text-[var(--ink-secondary)]">
                Reduced motion enabled
              </span>
            </div>
          </GlassCard>
        </div>
      </section>
    );
  }

  return (
    <section
      id={id}
      ref={trackRef}
      className={`relative w-full min-h-[240vh] sm:min-h-[300vh] bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-b border-[var(--border-hairline)] t-surface ${className}`}
      data-testid="motion-frames-showcase"
    >
      <div
        ref={frameBoxRef}
        data-testid="motion-frames-sticky"
        className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[var(--bg-canvas)]"
      >
        {/* Full-bleed matched 4K poster behind canvas while frames stream in */}
        {activeManifest?.poster && (
          <img
            src={`/media/frames/${activeManifest.poster}`}
            alt={`${activeSceneMeta.label} preview frame`}
            loading="eager"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        {/* Full-bleed critically-damped WebP sequence canvas */}
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={`${activeSceneMeta.label} scroll-linked architectural sequence`}
          className="absolute inset-0 h-full w-full"
        />

        {/* Restrained top & bottom edge scrims — middle 65% stays crystal sharp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-40"
          style={{
            background: isDark
              ? 'linear-gradient(180deg, rgba(7,8,10,0.64) 0%, rgba(7,8,10,0.18) 58%, transparent 100%)'
              : 'linear-gradient(180deg, rgba(244,241,234,0.68) 0%, rgba(244,241,234,0.22) 58%, transparent 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-36"
          style={{
            background: isDark
              ? 'linear-gradient(0deg, rgba(7,8,10,0.72) 0%, rgba(7,8,10,0.2) 58%, transparent 100%)'
              : 'linear-gradient(0deg, rgba(244,241,234,0.72) 0%, rgba(244,241,234,0.22) 58%, transparent 100%)',
          }}
        />

        {/* Alter-style hairline corner viewfinder brackets */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-[84px] bottom-4 sm:inset-x-8 sm:top-[92px] sm:bottom-6 z-[2]"
        >
          <span className="viewfinder-bracket viewfinder-bracket-tl" style={{ top: 0, left: 0 }} />
          <span className="viewfinder-bracket viewfinder-bracket-tr" style={{ top: 0, right: 0 }} />
          <span className="viewfinder-bracket viewfinder-bracket-bl" style={{ bottom: 0, left: 0 }} />
          <span className="viewfinder-bracket viewfinder-bracket-br" style={{ bottom: 0, right: 0 }} />
        </div>

        {/* Floating HUD overlay keeping center artwork unobstructed */}
        <div className="pointer-events-none relative z-10 mx-auto flex h-full w-full max-w-6xl flex-col justify-between px-5 pt-[88px] pb-5 sm:px-8 sm:pt-[96px] sm:pb-7">
          {/* Top bar: frosted title pill + scene switcher */}
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div className="glass-panel pointer-events-auto max-w-lg rounded-[20px] px-4 py-3 sm:px-5 sm:py-3.5">
              <p className="font-mono-num text-[11px] font-semibold tracking-[0.06em] text-[var(--accent-ink)]">
                (01) — 4K Motion Architecture
              </p>
              <h2 className="mt-1 font-display text-[22px] sm:text-[26px] font-bold leading-[1.12] tracking-[-0.025em] text-[var(--ink-primary)]">
                Built with architectural precision.
              </h2>
              <p className="mt-1 text-[13px] leading-snug text-[var(--ink-secondary)]">
                {activeSceneMeta.caption}
              </p>
            </div>

            {scenes.length > 1 && (
              <div
                role="tablist"
                aria-label="Motion frame scenes"
                className="apple-glass-track pointer-events-auto inline-flex items-center gap-1 rounded-full p-1 self-start"
              >
                {scenes.map((scene) => {
                  const selected = scene.id === activeSceneId;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveSceneId(scene.id)}
                      className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium whitespace-nowrap cursor-pointer t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--slate-mineral)] ${
                        selected
                          ? 'bg-[var(--btn-contrast-bg)] text-[var(--btn-contrast-text)]'
                          : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {scene.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Bottom dock: scrub progress bar + chapter jump buttons + frame counter */}
          <div className="glass-panel pointer-events-auto mr-[112px] sm:mr-0 flex flex-wrap items-center justify-between gap-3 rounded-full px-4 py-2.5 sm:px-5 sm:py-3">
            <div className="flex min-w-[120px] flex-1 items-center gap-3">
              <div className="h-[2px] w-full max-w-[220px] overflow-hidden rounded-full bg-[var(--border-hairline)]">
                <div
                  ref={progressBarRef}
                  className="h-full w-full origin-left bg-[var(--accent-bronze)]"
                  style={{ transform: 'scaleX(0.01)' }}
                />
              </div>
              <span
                ref={frameReadoutRef}
                className="font-mono-num text-[12px] tracking-[0.04em] text-[var(--ink-primary)] whitespace-nowrap"
              >
                001 / {String(totalFrames).padStart(3, '0')}
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-1" role="group" aria-label="Jump to frame chapter">
              {chapterStops.map((chapter) => (
                <button
                  key={chapter.index}
                  type="button"
                  onClick={() => jumpToProgress(chapter.progress)}
                  className="rounded-full px-2.5 py-1 text-[11.5px] font-medium text-[var(--ink-secondary)] hover:bg-[var(--bg-glass-subtle)] hover:text-[var(--ink-primary)] whitespace-nowrap cursor-pointer t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bronze)]"
                >
                  <span className="font-mono-num mr-1 opacity-75">{chapter.index}</span>
                  <span className="hidden sm:inline">{chapter.label}</span>
                </button>
              ))}
            </div>

            <span className="hidden md:inline font-mono-num text-[11.5px] text-[var(--ink-muted)] whitespace-nowrap">
              {activeManifest ? '4K Cycles · Scroll to scrub' : 'Preview · Scroll to scrub'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MotionFramesShowcase;
