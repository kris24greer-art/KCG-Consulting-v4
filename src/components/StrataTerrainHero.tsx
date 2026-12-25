import { useEffect, useRef, useState } from 'react';

export interface StrataTerrainHeroProps {
  /** Theme mode driving basalt obsidian (dark) vs. warm limestone travertine (light) terrain. */
  theme?: 'dark' | 'light';
  /** Optional wrapper class name. */
  className?: string;
}

const GRID_X = 42;
const GRID_Z = 28;
const INSTANCE_COUNT = GRID_X * GRID_Z;
const CELL_SIZE = 0.72;
const COLUMN_GAP = 0.06;
const COLUMN_BASE_WIDTH = CELL_SIZE - COLUMN_GAP;
const MAX_COLUMN_HEIGHT = 4.6;
const BASE_FLOOR_Y = -2.2;

function clamp(value: number, min: number, max: number): number {
  return value < min ? min : value > max ? max : value;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Deterministic topographic heightfield inspired by Southern Oregon's Rogue Valley
 * and Table Rock flat-topped basalt mesas. Terraced into discrete geological strata
 * steps so low directional light catches crisp architectural edges.
 */
function sampleTableRockHeight(gx: number, gz: number): {
  height: number;
  mesaFactor: number;
  ridgeBand: number;
} {
  const nx = gx / (GRID_X - 1) - 0.5; // -0.5 .. 0.5
  const nz = gz / (GRID_Z - 1) - 0.5; // -0.5 .. 0.5

  // Organic multi-octave geological warp (deterministic, no runtime jitter)
  const warpX =
    Math.sin(nz * 5.2 + 0.6) * 0.045 + Math.cos(nx * 6.8 - nz * 4.1) * 0.025;
  const warpZ =
    Math.cos(nx * 4.8 - 0.4) * 0.04 + Math.sin(nz * 7.1 + nx * 3.4) * 0.02;

  const wx = nx + warpX;
  const wz = nz + warpZ;

  // Primary Upper Table Rock mesa massif (upper-right quadrant framing hero text cleanly)
  const dMesaA = Math.hypot((wx - 0.24) * 1.15, (wz + 0.14) * 1.38);
  const mesaA = 1 - smoothstep(0.14, 0.34, dMesaA);
  const plateauA = Math.min(mesaA * 1.42, 0.92);

  // Secondary Lower Table Rock ridge (mid-far left background crest)
  const dMesaB = Math.hypot((wx + 0.34) * 1.25, (wz + 0.24) * 1.5);
  const mesaB = 1 - smoothstep(0.11, 0.29, dMesaB);
  const plateauB = Math.min(mesaB * 1.26, 0.72);

  // Distant Siskiyou ridge line along back horizon
  const backRidge = smoothstep(-0.08, -0.48, wz) * (0.48 + 0.18 * Math.sin(wx * 9.5 + 0.9));

  // Diagonal Rogue River valley channel carving low ground across bottom-left/center
  const riverCenter = -0.05 + nx * 0.45 + Math.sin(nx * 5.6) * 0.06;
  const riverDist = Math.abs(nz - riverCenter);
  const riverCarve = 1 - smoothstep(0.05, 0.21, riverDist);

  // Subtle folded basalt strata ripples
  const strataWaves =
    Math.sin(wx * 12.2 + wz * 6.4) * 0.06 +
    Math.cos(wx * 7.6 - wz * 11.4) * 0.05 +
    Math.sin(wx * 19.0 + wz * 14.2) * 0.025;

  // Foreground low plateau keeps left-bottom hero headline ultra-legible
  const frontClear = smoothstep(0.48, 0.14, nz - nx * 0.22);

  const raw =
    0.16 +
    Math.max(plateauA, plateauB * 0.92, backRidge * 0.85) * 0.82 +
    strataWaves -
    riverCarve * 0.26;

  const sculpted = clamp(raw * (0.62 + 0.38 * frontClear), 0.08, 1.0);

  // Quantize subtly into architectural stepped strata terraces
  const stepSize = 0.075;
  const terraced = Math.floor(sculpted / stepSize) * stepSize + (sculpted % stepSize) * 0.22;

  const mesaFactor = Math.max(plateauA, plateauB);
  const ridgeBand = clamp((terraced - 0.38) / 0.55, 0, 1);

  return {
    height: 0.42 + terraced * MAX_COLUMN_HEIGHT,
    mesaFactor,
    ridgeBand,
  };
}

/**
 * High-craft sculpted matte architectural SVG fallback rendered whenever
 * WebGL is unavailable, context is lost, or prefers-reduced-motion is active.
 */
function StrataTopographicFallback({ theme }: { theme: 'dark' | 'light' }) {
  const isDark = theme === 'dark';
  const bg = isDark ? '#07080A' : '#F4F1EA';
  const strokePrimary = isDark ? 'rgba(244, 246, 248, 0.14)' : 'rgba(20, 22, 25, 0.14)';
  const strokeBronze = isDark ? 'rgba(212, 114, 67, 0.36)' : 'rgba(180, 83, 36, 0.32)';
  const strokeSlate = isDark ? 'rgba(90, 143, 168, 0.28)' : 'rgba(63, 111, 133, 0.24)';
  const fillBand1 = isDark ? '#0B0F14' : '#EAE5DC';
  const fillBand2 = isDark ? '#10161D' : '#E2DDD2';
  const fillBand3 = isDark ? '#161C24' : '#D9D3C7';

  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{ backgroundColor: bg }}
      aria-hidden="true"
    >
      <svg
        className="h-full w-full object-cover"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="strata-horizon-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={bg} stopOpacity="0.92" />
            <stop offset="38%" stopColor={bg} stopOpacity="0.18" />
            <stop offset="100%" stopColor={bg} stopOpacity="0.88" />
          </linearGradient>
        </defs>

        {/* Terraced Table Rock architectural silhouettes */}
        <path
          d="M0 540 L210 470 L390 470 L495 520 L740 500 L910 380 L1180 380 L1290 430 L1440 410 L1440 900 L0 900 Z"
          fill={fillBand1}
          stroke={strokeSlate}
          strokeWidth="1"
        />
        <path
          d="M0 610 L170 555 L340 555 L460 615 L790 565 L955 445 L1220 445 L1340 505 L1440 490 L1440 900 L0 900 Z"
          fill={fillBand2}
          stroke={strokePrimary}
          strokeWidth="1"
        />
        <path
          d="M0 690 L240 640 L480 680 L760 635 L1010 530 L1275 530 L1440 595 L1440 900 L0 900 Z"
          fill={fillBand3}
          stroke={strokeBronze}
          strokeWidth="1.2"
        />

        {/* Subtle topographic contour lines */}
        {[0, 1, 2, 3, 4, 5, 6].map((idx) => {
          const y = 330 + idx * 54;
          return (
            <path
              key={idx}
              d={`M-40 ${y + 60} Q 340 ${y - 24 + idx * 6}, 660 ${y + 38} T 1480 ${y - 32 + idx * 4}`}
              stroke={idx === 2 || idx === 5 ? strokeBronze : strokePrimary}
              strokeWidth={idx === 2 ? '1.1' : '0.8'}
              strokeOpacity={0.75 - idx * 0.08}
            />
          );
        })}

        <rect width="1440" height="900" fill="url(#strata-horizon-fade)" />
      </svg>
    </div>
  );
}

/**
 * Signature real-time Three.js WebGL Southern Oregon Matte Voxel Terrain ("Strata Voxel").
 * - Instanced basalt/obsidian monolith columns sculpted like Rogue Valley / Table Rock mesas.
 * - Real dynamic PCFSoftShadowMap directional shadows with diffused terracotta/bronze rim
 *   and cool mineral slate fill (strictly ZERO neon glow or emissive bloom).
 * - Native OS cursor drives radial elevation waves & subtle camera parallax.
 * - HiDPI capped at 2x, IntersectionObserver pauses offscreen, ResizeObserver handles resize,
 *   full GPU resource disposal on unmount, and graceful SVG fallback for non-WebGL/reduced-motion.
 */
export default function StrataTerrainHero({
  theme,
  className = '',
}: StrataTerrainHeroProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [resolvedTheme, setResolvedTheme] = useState<'dark' | 'light'>(() => {
    if (theme) return theme;
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'dark';
  });
  const [useFallback, setUseFallback] = useState(false);

  const themeApiRef = useRef<{
    applyTheme: (next: 'dark' | 'light') => void;
  } | null>(null);

  // Sync theme from explicit prop or observe html.dark mutations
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

  // Apply palette shifts live inside the active Three.js scene without recreating WebGL context
  useEffect(() => {
    themeApiRef.current?.applyTheme(resolvedTheme);
  }, [resolvedTheme]);

  // Detect reduced motion upfront
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setUseFallback(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (useFallback) return;
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let rafId: number | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let intersectionObserver: IntersectionObserver | null = null;
    let cleanupFns: Array<() => void> = [];

    const initScene = async () => {
      const THREE = await import('three');
      if (disposed || !containerRef.current) return;

      let renderer: import('three').WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
        });
      } catch {
        if (!disposed) setUseFallback(true);
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(dpr);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.02;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.setAttribute('aria-hidden', 'true');

      const handleContextLost = (event: Event) => {
        event.preventDefault();
        if (!disposed) setUseFallback(true);
      };
      renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const fog = new THREE.FogExp2(0x07080a, 0.041);
      scene.fog = fog;
      scene.background = new THREE.Color(0x07080a);

      const width = Math.max(1, container.clientWidth);
      const height = Math.max(1, container.clientHeight);
      const camera = new THREE.PerspectiveCamera(34, width / height, 0.5, 95);
      const baseCamPos = new THREE.Vector3(-4.4, 9.6, 17.8);
      const baseLookAt = new THREE.Vector3(1.8, -0.35, -1.2);
      camera.position.copy(baseCamPos);
      camera.lookAt(baseLookAt);
      renderer.setSize(width, height, false);

      // Lighting rig: strictly matte architectural shadows + diffused bronze rim + slate fill
      const hemiLight = new THREE.HemisphereLight(0x5a8fa8, 0x07080a, 0.68);
      scene.add(hemiLight);

      const keyLight = new THREE.DirectionalLight(0xf4eee6, 2.35);
      keyLight.position.set(14, 19, 10);
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 4;
      keyLight.shadow.camera.far = 52;
      keyLight.shadow.camera.left = -19;
      keyLight.shadow.camera.right = 19;
      keyLight.shadow.camera.top = 15;
      keyLight.shadow.camera.bottom = -15;
      keyLight.shadow.bias = -0.0005;
      scene.add(keyLight);

      // Subtle diffused terracotta/bronze grazing rim light (zero neon emissive)
      const rimLight = new THREE.DirectionalLight(0xd47243, 0.72);
      rimLight.position.set(-16, 6.2, -9.5);
      scene.add(rimLight);

      // Cool mineral slate back fill to preserve crisp shadow-side facet reading
      const fillLight = new THREE.DirectionalLight(0x5a8fa8, 0.42);
      fillLight.position.set(6, 5.5, -16);
      scene.add(fillLight);

      // Base architectural plinth beneath the voxel columns so zero void peeks between gaps
      const plinthGeo = new THREE.PlaneGeometry(GRID_X * CELL_SIZE + 28, GRID_Z * CELL_SIZE + 28);
      const plinthMat = new THREE.MeshStandardMaterial({
        color: 0x090b0e,
        roughness: 0.96,
        metalness: 0.04,
      });
      const plinth = new THREE.Mesh(plinthGeo, plinthMat);
      plinth.rotation.x = -Math.PI / 2;
      plinth.position.y = BASE_FLOOR_Y;
      plinth.receiveShadow = true;
      scene.add(plinth);

      // Unit height box anchored at y=0 bottom so scale.y directly sets column height
      const boxGeo = new THREE.BoxGeometry(COLUMN_BASE_WIDTH, 1, COLUMN_BASE_WIDTH);
      boxGeo.translate(0, 0.5, 0);

      const voxelMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.88,
        metalness: 0.14,
      });

      const mesh = new THREE.InstancedMesh(boxGeo, voxelMat, INSTANCE_COUNT);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      scene.add(mesh);

      // Pre-allocate physics & terrain arrays
      const posX = new Float32Array(INSTANCE_COUNT);
      const posZ = new Float32Array(INSTANCE_COUNT);
      const baseHeight = new Float32Array(INSTANCE_COUNT);
      const curHeight = new Float32Array(INSTANCE_COUNT);
      const velocity = new Float32Array(INSTANCE_COUNT);
      const mesaFactors = new Float32Array(INSTANCE_COUNT);
      const ridgeBands = new Float32Array(INSTANCE_COUNT);

      const offsetX = ((GRID_X - 1) * CELL_SIZE) / 2;
      const offsetZ = ((GRID_Z - 1) * CELL_SIZE) / 2;

      const dummy = new THREE.Object3D();
      const tmpColor = new THREE.Color();

      let idx = 0;
      for (let gz = 0; gz < GRID_Z; gz++) {
        for (let gx = 0; gx < GRID_X; gx++) {
          const x = gx * CELL_SIZE - offsetX;
          const z = gz * CELL_SIZE - offsetZ;
          const sample = sampleTableRockHeight(gx, gz);
          posX[idx] = x;
          posZ[idx] = z;
          baseHeight[idx] = sample.height;
          curHeight[idx] = sample.height;
          velocity[idx] = 0;
          mesaFactors[idx] = sample.mesaFactor;
          ridgeBands[idx] = sample.ridgeBand;

          dummy.position.set(x, BASE_FLOOR_Y, z);
          dummy.scale.set(1, sample.height, 1);
          dummy.updateMatrix();
          mesh.setMatrixAt(idx, dummy.matrix);
          idx++;
        }
      }
      mesh.instanceMatrix.needsUpdate = true;

      const applyTheme = (mode: 'dark' | 'light') => {
        const isDark = mode === 'dark';
        const bgHex = isDark ? 0x07080a : 0xf4f1ea;
        scene.background = new THREE.Color(bgHex);
        fog.color.setHex(bgHex);
        fog.density = isDark ? 0.041 : 0.032;

        plinthMat.color.setHex(isDark ? 0x090b0e : 0xe9e4da);
        voxelMat.roughness = isDark ? 0.88 : 0.91;
        voxelMat.metalness = isDark ? 0.14 : 0.05;

        hemiLight.color.setHex(isDark ? 0x5a8fa8 : 0x7da4b8);
        hemiLight.groundColor.setHex(isDark ? 0x07080a : 0xd9d2c5);
        hemiLight.intensity = isDark ? 0.68 : 0.98;

        keyLight.color.setHex(isDark ? 0xf4eee6 : 0xfff8ee);
        keyLight.intensity = isDark ? 2.35 : 1.78;

        rimLight.color.setHex(isDark ? 0xd47243 : 0xc25e2c);
        rimLight.intensity = isDark ? 0.72 : 0.42;

        fillLight.color.setHex(isDark ? 0x5a8fa8 : 0x3f6f85);
        fillLight.intensity = isDark ? 0.42 : 0.34;

        renderer.toneMappingExposure = isDark ? 1.02 : 0.98;

        const lowColor = new THREE.Color(isDark ? 0x0f1419 : 0xcfc8bc);
        const midColor = new THREE.Color(isDark ? 0x1e252e : 0xddd7cc);
        const capColor = new THREE.Color(isDark ? 0x2c3138 : 0xebe6dc);
        const bronzeTint = new THREE.Color(isDark ? 0x5d3927 : 0xc9a38b);
        const slateTint = new THREE.Color(isDark ? 0x223844 : 0x9cb1bc);

        for (let i = 0; i < INSTANCE_COUNT; i++) {
          const band = ridgeBands[i];
          const mesa = mesaFactors[i];
          if (band < 0.5) {
            tmpColor.lerpColors(lowColor, midColor, band * 2);
          } else {
            tmpColor.lerpColors(midColor, capColor, (band - 0.5) * 2);
          }
          // Subtle warm iron/bronze dusting on elevated Table Rock strata faces
          if (mesa > 0.45) {
            tmpColor.lerp(bronzeTint, (mesa - 0.45) * 0.46);
          } else if (band < 0.25) {
            // Subtle cool mineral slate tint inside the Rogue River basin
            tmpColor.lerp(slateTint, (0.25 - band) * 0.85);
          }
          mesh.setColorAt(i, tmpColor);
        }
        if (mesh.instanceColor) {
          mesh.instanceColor.needsUpdate = true;
        }
      };

      themeApiRef.current = { applyTheme };
      applyTheme(resolvedTheme);

      // Native OS cursor raycasting onto horizontal ground plane
      const raycaster = new THREE.Raycaster();
      const pointerNdc = new THREE.Vector2(99, 99);
      const smoothedNdc = new THREE.Vector2(0, 0);
      const hoverPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0.2);
      const hoverWorld = new THREE.Vector3(999, 0, 999);
      const tmpHit = new THREE.Vector3();
      let pointerActive = false;
      let scrollProgress = 0;

      const handlePointerMove = (event: PointerEvent) => {
        if (event.pointerType === 'touch') return;
        const rect = container.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = -((event.clientY - rect.top) / rect.height) * 2 + 1;
        pointerNdc.set(clamp(nx, -1.2, 1.2), clamp(ny, -1.2, 1.2));
        pointerActive = event.clientY >= rect.top - 120 && event.clientY <= rect.bottom + 120;
      };

      const handlePointerLeave = () => {
        pointerActive = false;
      };

      const handleScroll = () => {
        scrollProgress = clamp(window.scrollY / Math.max(1, window.innerHeight), 0, 1);
      };

      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      document.addEventListener('pointerleave', handlePointerLeave);
      window.addEventListener('scroll', handleScroll, { passive: true });
      handleScroll();

      // Viewport visibility / tab pause control
      let isInView = true;
      let isTabVisible = !document.hidden;
      let lastTime = performance.now();

      const updateRunningState = () => {
        const shouldRun = isInView && isTabVisible && !disposed;
        if (shouldRun && rafId === null) {
          lastTime = performance.now();
          rafId = window.requestAnimationFrame(animate);
        } else if (!shouldRun && rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      };

      const handleVisibilityChange = () => {
        isTabVisible = !document.hidden;
        updateRunningState();
      };
      document.addEventListener('visibilitychange', handleVisibilityChange);

      const syncSize = () => {
        if (disposed || !container) return;
        const w = Math.max(1, container.clientWidth);
        const h = Math.max(1, container.clientHeight);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(w, h, false);
      };

      if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(syncSize);
        resizeObserver.observe(container);
      } else {
        window.addEventListener('resize', syncSize, { passive: true });
      }

      if (typeof IntersectionObserver !== 'undefined') {
        intersectionObserver = new IntersectionObserver(
          (entries) => {
            isInView = entries.some((entry) => entry.isIntersecting);
            updateRunningState();
          },
          { threshold: 0.01 }
        );
        intersectionObserver.observe(container);
      }

      // Animation loop (spring-damped basalt columns + subtle camera parallax)
      const springStiffness = 38;
      const springDamping = 7.4;

      const animate = (now: number) => {
        if (disposed) return;
        const dt = Math.min(0.04, Math.max(0.004, (now - lastTime) / 1000));
        lastTime = now;
        const elapsed = now * 0.001;

        // Smooth camera parallax driven by native OS cursor + scroll depth
        const targetCamX = pointerActive ? pointerNdc.x * 1.15 : 0;
        const targetCamY = pointerActive ? pointerNdc.y * 0.48 : 0;
        smoothedNdc.x += (targetCamX - smoothedNdc.x) * Math.min(1, dt * 3.8);
        smoothedNdc.y += (targetCamY - smoothedNdc.y) * Math.min(1, dt * 3.8);

        camera.position.set(
          baseCamPos.x + smoothedNdc.x,
          baseCamPos.y + smoothedNdc.y - scrollProgress * 1.45,
          baseCamPos.z + scrollProgress * 2.4
        );
        camera.lookAt(
          baseLookAt.x + smoothedNdc.x * 0.25,
          baseLookAt.y - scrollProgress * 0.5,
          baseLookAt.z
        );

        // Raycast cursor position onto terrain plane
        if (pointerActive) {
          raycaster.setFromCamera(pointerNdc, camera);
          if (raycaster.ray.intersectPlane(hoverPlane, tmpHit)) {
            hoverWorld.lerp(tmpHit, Math.min(1, dt * 11));
          }
        } else {
          hoverWorld.set(999, 0, 999);
        }

        const hx = hoverWorld.x;
        const hz = hoverWorld.z;
        const radiusSq = 28; // ~5.3 unit smooth cursor wave radius

        for (let i = 0; i < INSTANCE_COUNT; i++) {
          const x = posX[i];
          const z = posZ[i];

          // Gentle architectural topographic breath
          const breath =
            Math.sin(elapsed * 0.52 + x * 0.24 + z * 0.18) * 0.085 +
            Math.cos(elapsed * 0.34 - x * 0.16 + z * 0.22) * 0.045;

          // Native cursor basalt ripple lift
          let ripple = 0;
          if (pointerActive) {
            const dx = x - hx;
            const dz = z - hz;
            const distSq = dx * dx + dz * dz;
            if (distSq < radiusSq) {
              const dist = Math.sqrt(distSq);
              const falloff = 1 - dist / Math.sqrt(radiusSq);
              const wave = Math.cos(dist * 0.85 - elapsed * 2.4) * 0.14;
              ripple = falloff * falloff * (1.28 + wave);
            }
          }

          const targetH = Math.max(0.28, baseHeight[i] + breath + ripple);
          const accel = (targetH - curHeight[i]) * springStiffness - velocity[i] * springDamping;
          velocity[i] += accel * dt;
          curHeight[i] += velocity[i] * dt;

          dummy.position.set(x, BASE_FLOOR_Y, z);
          dummy.scale.set(1, curHeight[i], 1);
          dummy.updateMatrix();
          mesh.setMatrixAt(i, dummy.matrix);
        }

        mesh.instanceMatrix.needsUpdate = true;
        renderer.render(scene, camera);
        rafId = window.requestAnimationFrame(animate);
      };

      updateRunningState();

      cleanupFns = [
        () => window.removeEventListener('pointermove', handlePointerMove),
        () => document.removeEventListener('pointerleave', handlePointerLeave),
        () => window.removeEventListener('scroll', handleScroll),
        () => document.removeEventListener('visibilitychange', handleVisibilityChange),
        () => window.removeEventListener('resize', syncSize),
        () => renderer.domElement.removeEventListener('webglcontextlost', handleContextLost),
        () => {
          themeApiRef.current = null;
          boxGeo.dispose();
          voxelMat.dispose();
          plinthGeo.dispose();
          plinthMat.dispose();
          mesh.dispose();
          renderer.dispose();
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        },
      ];
    };

    void initScene();

    return () => {
      disposed = true;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      cleanupFns.forEach((fn) => fn());
    };
  }, [useFallback]);

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      data-testid="strata-terrain-hero"
    >
      {useFallback ? (
        <StrataTopographicFallback theme={resolvedTheme} />
      ) : (
        <div
          ref={containerRef}
          className="h-full w-full"
          aria-hidden="true"
        />
      )}
      {/* Subtle bottom horizon vignette so foreground hero copy always hits crisp WCAG AA contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            resolvedTheme === 'dark'
              ? 'linear-gradient(180deg, rgba(7,8,10,0.46) 0%, rgba(7,8,10,0.08) 38%, rgba(7,8,10,0.52) 78%, rgba(7,8,10,0.92) 100%)'
              : 'linear-gradient(180deg, rgba(244,241,234,0.48) 0%, rgba(244,241,234,0.08) 40%, rgba(244,241,234,0.46) 80%, rgba(244,241,234,0.90) 100%)',
        }}
      />
    </div>
  );
}
