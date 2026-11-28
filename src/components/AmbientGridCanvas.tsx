import { useEffect, useRef } from 'react';
import type { ColorMode, PaletteId } from '../utils/portfolioLogic';

interface AmbientGridCanvasProps {
  colorMode: ColorMode;
  palette: PaletteId;
}

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  isPrimary: boolean;
}

export function AmbientGridCanvas({ colorMode, palette }: AmbientGridCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let animationFrameId = 0;
    let particles: Particle[] = [];

    const getParticleColors = () => {
      if (palette === 'coral') {
        return colorMode === 'dark'
          ? ['rgba(251, 113, 133, 0.30)', 'rgba(251, 146, 60, 0.24)']
          : ['rgba(225, 29, 72, 0.16)', 'rgba(234, 88, 12, 0.14)'];
      }
      return colorMode === 'dark'
        ? ['rgba(192, 132, 252, 0.30)', 'rgba(244, 114, 182, 0.24)']
        : ['rgba(147, 51, 234, 0.18)', 'rgba(236, 72, 153, 0.15)'];
    };

    const init = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(36, Math.max(14, Math.floor((w * h) / 42000)));
      particles = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2 + 1.2,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        isPrimary: idx % 2 === 0,
      }));
    };

    const draw = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const [c1, c2] = getParticleColors();
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        if (!motionQuery.matches) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x > w) p.x = 0;
          else if (p.x < 0) p.x = w;
          if (p.y > h) p.y = 0;
          else if (p.y < 0) p.y = h;
        }
        ctx.fillStyle = p.isPrimary ? c1 : c2;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    let last = 0;
    const loop = (t: number) => {
      if (t - last > 38) {
        draw();
        last = t;
      }
      if (!motionQuery.matches) {
        animationFrameId = window.requestAnimationFrame(loop);
      }
    };

    init();
    draw();
    if (!motionQuery.matches) {
      animationFrameId = window.requestAnimationFrame(loop);
    }
    window.addEventListener('resize', init);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', init);
    };
  }, [colorMode, palette]);

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Organic soft atmosphere blobs inspired by original design */}
      <div
        className="absolute -top-28 -left-24 w-[380px] h-[380px] rounded-full blur-3xl opacity-70"
        style={{ background: 'var(--glow-a)' }}
      />
      <div
        className="absolute top-1/3 -right-28 w-[420px] h-[420px] rounded-full blur-3xl opacity-60"
        style={{ background: 'var(--glow-b)' }}
      />
      <div
        className="absolute -bottom-24 left-1/4 w-[340px] h-[340px] rounded-full blur-3xl opacity-50"
        style={{ background: 'var(--glow-a)' }}
      />
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
}
