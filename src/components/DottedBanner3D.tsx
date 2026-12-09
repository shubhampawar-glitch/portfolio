import { useEffect, useRef } from 'react';

interface Particle {
  // Resting grid coordinates in banner space
  homeX: number;
  homeY: number;
  homeZ: number;
  // Current 3D simulation coordinates
  x: number;
  y: number;
  z: number;
  // 3D velocities
  vx: number;
  vy: number;
  vz: number;
  // Subtle per-particle variation for organic depth & floating
  baseRadius: number;
  phaseX: number;
  phaseY: number;
  phaseZ: number;
  freq: number;
  depthWeight: number;
  // Transient illumination [0..1] from cursor proximity & click ripples
  glow: number;
}

interface Ripple {
  x: number;
  y: number;
  startTime: number;
}

const GRID_SPACING = 14;
const BASE_DOT_RADIUS = 1.3;
const PERSPECTIVE = 260;
const CURSOR_RADIUS = 115;
const RIPPLE_SPEED = 260; // px per second
const RIPPLE_BANDWIDTH = 42;
const RIPPLE_DURATION = 1.25; // seconds

// Spring & motion constants
const SPRING_STIFFNESS = 68;
const SPRING_DAMPING = 9.2;

function readIsDarkMode(): boolean {
  if (typeof document === 'undefined') return false;
  return document.documentElement.classList.contains('dark');
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Generates particles aligned to the existing 14px x 14px dotted grid,
 * preserving the resting dotted pattern as the initial visual state.
 */
function createParticles(width: number, height: number, isCoarsePointer: boolean): Particle[] {
  const particles: Particle[] = [];
  if (width <= 0 || height <= 0) return particles;

  const spacing = isCoarsePointer ? 16 : GRID_SPACING;
  const half = spacing / 2;
  const cols = Math.ceil(width / spacing);
  const rows = Math.ceil(height / spacing);

  for (let row = 0; row < rows; row++) {
    const py = half + row * spacing;
    if (py > height + 2) continue;

    for (let col = 0; col < cols; col++) {
      const px = half + col * spacing;
      if (px > width + 2) continue;

      const seed = Math.sin(col * 12.9898 + row * 78.233) * 43758.5453;
      const rand = seed - Math.floor(seed);
      const seed2 = Math.sin(col * 39.346 + row * 11.135) * 24634.6345;
      const rand2 = seed2 - Math.floor(seed2);

      // Subtle resting depth plane variation for natural 3D perspective
      const homeZ = (rand - 0.5) * 24;

      particles.push({
        homeX: px,
        homeY: py,
        homeZ,
        x: px,
        y: py,
        z: homeZ,
        vx: 0,
        vy: 0,
        vz: 0,
        baseRadius: BASE_DOT_RADIUS * (0.85 + rand2 * 0.32),
        phaseX: rand * Math.PI * 2,
        phaseY: rand2 * Math.PI * 2,
        phaseZ: (rand + rand2) * Math.PI,
        freq: 0.9 + rand * 0.65,
        depthWeight: 0.78 + rand2 * 0.48,
        glow: 0,
      });
    }
  }

  return particles;
}

export function DottedBanner3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointerQuery = window.matchMedia('(pointer: coarse)');

    let prefersReducedMotion = motionQuery.matches;
    let isCoarsePointer = coarsePointerQuery.matches;
    let isDark = readIsDarkMode();

    let width = container.clientWidth || 570;
    let height = container.clientHeight || 100;
    let dpr = clamp(window.devicePixelRatio || 1, 1, 2);
    let particles: Particle[] = createParticles(width, height, isCoarsePointer);

    const pointer = {
      targetX: width * 0.5,
      targetY: height * 0.5,
      x: width * 0.5,
      y: height * 0.5,
      active: false,
      alpha: 0,
    };

    const ripples: Ripple[] = [];
    let rafId: number | null = null;
    let lastTime = performance.now();
    let elapsed = 0;
    let isVisible = true;
    let isDocumentVisible = !document.hidden;

    const configureCanvasSize = () => {
      const nextWidth = container.clientWidth;
      const nextHeight = container.clientHeight;
      const nextDpr = clamp(window.devicePixelRatio || 1, 1, 2);

      if (nextWidth === 0 || nextHeight === 0) return;

      width = nextWidth;
      height = nextHeight;
      dpr = nextDpr;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      particles = createParticles(width, height, isCoarsePointer);
      if (!pointer.active) {
        pointer.targetX = width * 0.5;
        pointer.targetY = height * 0.5;
        pointer.x = pointer.targetX;
        pointer.y = pointer.targetY;
      }
    };

    const renderFrame = (dt: number, nowSec: number, animate: boolean) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const centerX = width * 0.5;
      const centerY = height * 0.5;

      // Smooth pointer tracking and glow fade
      const pointerEase = dt > 0 ? 1 - Math.exp(-16 * dt) : 1;
      pointer.x = lerp(pointer.x, pointer.targetX, pointerEase);
      pointer.y = lerp(pointer.y, pointer.targetY, pointerEase);
      pointer.alpha = lerp(
        pointer.alpha,
        pointer.active ? 1 : 0,
        dt > 0 ? 1 - Math.exp(-9 * dt) : 1
      );

      // Subtle 3D camera parallax based on smoothed cursor
      const camOffsetX =
        animate && !isCoarsePointer
          ? ((pointer.x - centerX) / Math.max(centerX, 1)) * 9 * pointer.alpha
          : 0;
      const camOffsetY =
        animate && !isCoarsePointer
          ? ((pointer.y - centerY) / Math.max(centerY, 1)) * 4.5 * pointer.alpha
          : 0;

      // Soft ambient light/glow around cursor
      if (animate && pointer.alpha > 0.01 && !isCoarsePointer) {
        const glowRadius = CURSOR_RADIUS * 1.1;
        const grad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          glowRadius
        );
        if (isDark) {
          grad.addColorStop(0, `rgba(255, 255, 255, ${(0.14 * pointer.alpha).toFixed(4)})`);
          grad.addColorStop(0.42, `rgba(235, 235, 235, ${(0.055 * pointer.alpha).toFixed(4)})`);
          grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        } else {
          grad.addColorStop(0, `rgba(17, 17, 17, ${(0.07 * pointer.alpha).toFixed(4)})`);
          grad.addColorStop(0.45, `rgba(17, 17, 17, ${(0.025 * pointer.alpha).toFixed(4)})`);
          grad.addColorStop(1, 'rgba(17, 17, 17, 0)');
        }
        ctx.fillStyle = grad;
        ctx.fillRect(
          pointer.x - glowRadius,
          pointer.y - glowRadius,
          glowRadius * 2,
          glowRadius * 2
        );
      }

      // Prune expired ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        if (nowSec - ripples[i].startTime > RIPPLE_DURATION) {
          ripples.splice(i, 1);
        }
      }

      const springDamp = dt > 0 ? Math.exp(-SPRING_DAMPING * dt) : 1;

      // Base palette matching the portfolio's existing theme tokens
      // Dark: subtle grey (#3A3A3A) -> soft bright white (#F2F2F2)
      // Light: subtle grey (#D4D4D4) -> crisp charcoal (#262626)
      const restR = isDark ? 56 : 212;
      const restG = isDark ? 56 : 212;
      const restB = isDark ? 56 : 212;

      const activeR = isDark ? 245 : 38;
      const activeG = isDark ? 245 : 38;
      const activeB = isDark ? 245 : 38;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (animate) {
          // Subtle ambient 3D floating + calm traveling wave so depth is visible even at rest
          const floatAmpXY = isCoarsePointer ? 2.0 : 1.65;
          const floatAmpZ = isCoarsePointer ? 18 : 14;

          const waveField =
            Math.sin(p.homeX * 0.024 - elapsed * 1.15 + p.homeY * 0.018) *
            (isCoarsePointer ? 1.4 : 0.9);

          const floatX = Math.sin(elapsed * p.freq + p.phaseX) * floatAmpXY;
          const floatY =
            Math.cos(elapsed * (p.freq * 0.85) + p.phaseY) * floatAmpXY + waveField;
          const floatZ =
            Math.sin(elapsed * (p.freq * 0.72) + p.phaseZ) * floatAmpZ - waveField * 10;

          let targetX = p.homeX + floatX;
          let targetY = p.homeY + floatY;
          let targetZ = p.homeZ + floatZ;
          // Subtle ambient luminance shimmer tied to Z-wave
          let targetGlow = clamp((-floatZ / 24) * 0.14, 0, 0.14);

          // 3D mouse repulsion + lifted wave contour
          if (pointer.alpha > 0.01 && !isCoarsePointer) {
            const dx = p.homeX - pointer.x;
            const dy = p.homeY - pointer.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < CURSOR_RADIUS * CURSOR_RADIUS) {
              const dist = Math.sqrt(distSq) || 0.001;
              const norm = 1 - dist / CURSOR_RADIUS;
              const falloff = norm * norm * (3 - 2 * norm) * pointer.alpha;

              const repelXY = falloff * 22 * p.depthWeight;
              targetX += (dx / dist) * repelXY;
              targetY += (dy / dist) * repelXY;
              // Lift surrounding wave crest toward viewer (-Z) while depressing center slightly
              targetZ -= Math.sin(norm * Math.PI) * 52 * pointer.alpha * p.depthWeight;

              targetGlow = Math.max(targetGlow, falloff * 0.95);
            }
          }

          // Expanding click/tap ripples across nearby particles
          for (let r = 0; r < ripples.length; r++) {
            const ripple = ripples[r];
            const age = nowSec - ripple.startTime;
            const waveRadius = age * RIPPLE_SPEED;
            const dx = p.homeX - ripple.x;
            const dy = p.homeY - ripple.y;
            const dist = Math.sqrt(dx * dx + dy * dy) || 0.001;
            const diff = Math.abs(dist - waveRadius);

            if (diff < RIPPLE_BANDWIDTH) {
              const lifeFade = 1 - age / RIPPLE_DURATION;
              const ringProfile = Math.cos((diff / RIPPLE_BANDWIDTH) * (Math.PI * 0.5));
              const impulse = ringProfile * ringProfile * lifeFade;

              targetX += (dx / dist) * impulse * 16;
              targetY += (dy / dist) * impulse * 16;
              targetZ -= impulse * 48;
              targetGlow = Math.max(targetGlow, impulse);
            }
          }

          // Spring integration toward target 3D position
          if (dt > 0) {
            p.vx = (p.vx + (targetX - p.x) * SPRING_STIFFNESS * dt) * springDamp;
            p.vy = (p.vy + (targetY - p.y) * SPRING_STIFFNESS * dt) * springDamp;
            p.vz = (p.vz + (targetZ - p.z) * SPRING_STIFFNESS * dt) * springDamp;

            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.z += p.vz * dt;
            p.glow = lerp(p.glow, targetGlow, 1 - Math.exp(-14 * dt));
          }
        } else {
          p.x = p.homeX;
          p.y = p.homeY;
          p.z = 0;
          p.glow = 0;
        }

        // Perspective projection
        const zDepth = animate ? p.z : 0;
        const safeDepth = Math.max(PERSPECTIVE + zDepth, 55);
        const perspectiveScale = PERSPECTIVE / safeDepth;

        const screenX =
          centerX + (p.x - centerX - camOffsetX * (zDepth * 0.03 + 0.5)) * perspectiveScale;
        const screenY =
          centerY + (p.y - centerY - camOffsetY * (zDepth * 0.03 + 0.5)) * perspectiveScale;

        const radius = clamp(p.baseRadius * perspectiveScale * (1 + p.glow * 0.45), 0.6, 2.9);

        // Depth-attenuated opacity + proximity/ripple luminance
        const depthAlpha = animate ? clamp(0.86 - zDepth * 0.011, 0.42, 1) : 1;
        const mix = clamp(p.glow, 0, 1);

        const rCol = Math.round(lerp(restR, activeR, mix));
        const gCol = Math.round(lerp(restG, activeG, mix));
        const bCol = Math.round(lerp(restB, activeB, mix));
        const alpha = clamp(depthAlpha + mix * 0.25, 0.35, 1);

        // Soft micro-halo for illuminated particles
        if (mix > 0.16) {
          ctx.beginPath();
          ctx.arc(screenX, screenY, radius * 2.25, 0, Math.PI * 2);
          ctx.fillStyle = isDark
            ? `rgba(255, 255, 255, ${(mix * 0.18).toFixed(3)})`
            : `rgba(17, 17, 17, ${(mix * 0.08).toFixed(3)})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(screenX, screenY, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
    };

    const tick = (now: number) => {
      if (!isVisible || !isDocumentVisible || prefersReducedMotion) {
        rafId = null;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      renderFrame(dt, now / 1000, true);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        renderFrame(0, performance.now() / 1000, false);
        return;
      }
      if (rafId === null && isVisible && isDocumentVisible) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    configureCanvasSize();
    renderFrame(0, performance.now() / 1000, !prefersReducedMotion);
    startLoop();

    const updatePointerFromEvent = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.targetX = e.clientX - rect.left;
      pointer.targetY = e.clientY - rect.top;
    };

    const handlePointerEnter = (e: PointerEvent) => {
      if (prefersReducedMotion || e.pointerType === 'touch') return;
      updatePointerFromEvent(e);
      pointer.x = pointer.targetX;
      pointer.y = pointer.targetY;
      pointer.active = true;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion || e.pointerType === 'touch') return;
      updatePointerFromEvent(e);
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      const rect = container.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      ripples.push({
        x: clickX,
        y: clickY,
        startTime: performance.now() / 1000,
      });

      if (ripples.length > 5) {
        ripples.shift();
      }
    };

    container.addEventListener('pointerenter', handlePointerEnter);
    container.addEventListener('pointermove', handlePointerMove);
    container.addEventListener('pointerleave', handlePointerLeave);
    container.addEventListener('pointerdown', handlePointerDown);

    const resizeObserver = new ResizeObserver(() => {
      configureCanvasSize();
      if (prefersReducedMotion) {
        renderFrame(0, performance.now() / 1000, false);
      } else {
        startLoop();
      }
    });
    resizeObserver.observe(container);

    // Pause only when clearly scrolled out of viewport (avoid false-negative pauses on mount)
    let intersectionObserver: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          isVisible = entry.isIntersecting || entry.intersectionRatio > 0;
          if (isVisible) {
            startLoop();
          } else {
            stopLoop();
          }
        },
        { threshold: 0 }
      );
      intersectionObserver.observe(container);
    }

    const themeObserver = new MutationObserver(() => {
      const nextDark = readIsDarkMode();
      if (nextDark !== isDark) {
        isDark = nextDark;
        if (prefersReducedMotion) {
          renderFrame(0, performance.now() / 1000, false);
        }
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const handleVisibilityChange = () => {
      isDocumentVisible = !document.hidden;
      if (isDocumentVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      if (prefersReducedMotion) {
        stopLoop();
        renderFrame(0, performance.now() / 1000, false);
      } else {
        startLoop();
      }
    };
    motionQuery.addEventListener('change', handleMotionChange);

    const handlePointerTypeChange = (e: MediaQueryListEvent) => {
      isCoarsePointer = e.matches;
      configureCanvasSize();
      if (prefersReducedMotion) {
        renderFrame(0, performance.now() / 1000, false);
      }
    };
    coarsePointerQuery.addEventListener('change', handlePointerTypeChange);

    return () => {
      stopLoop();
      container.removeEventListener('pointerenter', handlePointerEnter);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      container.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery.removeEventListener('change', handleMotionChange);
      coarsePointerQuery.removeEventListener('change', handlePointerTypeChange);
      resizeObserver.disconnect();
      intersectionObserver?.disconnect();
      themeObserver.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[100px] border-b border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface overflow-hidden select-none touch-pan-y"
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        className="block w-full h-full pointer-events-none"
      />
    </div>
  );
}
