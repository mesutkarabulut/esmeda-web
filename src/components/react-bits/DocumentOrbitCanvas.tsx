import { useEffect, useRef } from 'react';

interface DocumentNode {
  angle: number;
  speed: number;
  radiusX: number;
  radiusY: number;
  phase: number;
  w: number;
  h: number;
  double: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

export default function DocumentOrbitCanvas({
  className = '',
  centerXRatio = 0.5,
  centerYRatio = 0.5,
}: {
  className?: string;
  centerXRatio?: number;
  centerYRatio?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let hasMask = false;
    const maskCanvas = document.createElement('canvas');
    const maskCtx = maskCanvas.getContext('2d');

    // Spread nodes across wide concentric ellipses spanning the full hero stage
    const nodes: DocumentNode[] = [
      { angle: 0.08, speed: 0.06, radiusX: 0.43, radiusY: 0.36, phase: 0.0, w: 34, h: 44, double: false },
      { angle: 0.55, speed: -0.055, radiusX: 0.46, radiusY: 0.42, phase: 1.1, w: 32, h: 42, double: true },
      { angle: 1.05, speed: 0.07, radiusX: 0.36, radiusY: 0.44, phase: 2.0, w: 30, h: 38, double: false },
      { angle: 1.55, speed: -0.06, radiusX: 0.41, radiusY: 0.43, phase: 0.6, w: 34, h: 44, double: true },
      { angle: 2.05, speed: 0.055, radiusX: 0.45, radiusY: 0.39, phase: 1.7, w: 32, h: 42, double: false },
      { angle: 2.55, speed: -0.07, radiusX: 0.33, radiusY: 0.34, phase: 2.9, w: 34, h: 44, double: false },
      { angle: 3.05, speed: 0.065, radiusX: 0.46, radiusY: 0.4, phase: 2.3, w: 32, h: 42, double: true },
      { angle: 3.55, speed: -0.055, radiusX: 0.42, radiusY: 0.44, phase: 0.4, w: 30, h: 38, double: false },
      { angle: 4.05, speed: 0.06, radiusX: 0.35, radiusY: 0.43, phase: 1.4, w: 34, h: 44, double: false },
      { angle: 4.55, speed: -0.07, radiusX: 0.45, radiusY: 0.38, phase: 2.6, w: 32, h: 42, double: true },
      { angle: 5.05, speed: 0.055, radiusX: 0.43, radiusY: 0.33, phase: 0.9, w: 30, h: 38, double: false },
      { angle: 5.55, speed: -0.06, radiusX: 0.3, radiusY: 0.39, phase: 1.9, w: 32, h: 42, double: false },
      { angle: 5.95, speed: 0.065, radiusX: 0.47, radiusY: 0.31, phase: 3.1, w: 34, h: 44, double: true },
    ];

    const particles: Particle[] = Array.from({ length: 56 }, (_, idx) => ({
      x: ((idx * 37) % 100) / 100,
      y: ((idx * 61) % 100) / 100,
      vx: ((idx % 5) - 2) * 0.00014,
      vy: (((idx + 2) % 5) - 2) * 0.00014,
      r: 1 + (idx % 3) * 0.55,
      alpha: 0.24 + (idx % 4) * 0.14,
    }));

    const buildMask = (rect: DOMRect) => {
      hasMask = false;
      if (!maskCtx) return;
      maskCanvas.width = canvas.width;
      maskCanvas.height = canvas.height;
      maskCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      maskCtx.clearRect(0, 0, width, height);

      const copyEl = document.querySelector('[data-hero-copy]');
      if (!copyEl) return;

      const cr = copyEl.getBoundingClientRect();
      const mx = cr.left - rect.left;
      const my = cr.top - rect.top;
      const mw = cr.width;
      const mh = cr.height;
      if (mw <= 0 || mh <= 0) return;

      // Feather outward around the hero copy box so text & CTAs sit over clean background
      const steps = 12;
      const maxPad = 32;
      for (let i = steps; i >= 1; i--) {
        const pad = (i / steps) * maxPad;
        maskCtx.beginPath();
        maskCtx.roundRect(mx - pad, my - pad * 0.8, mw + pad * 2, mh + pad * 1.6, 28 + pad);
        maskCtx.fillStyle = 'rgba(0, 0, 0, 0.14)';
        maskCtx.fill();
      }
      maskCtx.beginPath();
      maskCtx.roundRect(mx - 4, my - 4, mw + 8, mh + 8, 24);
      maskCtx.fillStyle = 'rgba(0, 0, 0, 1)';
      maskCtx.fill();
      hasMask = true;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(300, rect.width);
      height = Math.max(300, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      buildMask(rect);
    };

    const drawDocumentCard = (x: number, y: number, w: number, h: number, isDouble: boolean, pulse: number) => {
      const drawSheet = (sx: number, sy: number, alphaBoost: number) => {
        ctx.save();
        ctx.translate(sx - w / 2, sy - h / 2);

        ctx.beginPath();
        ctx.roundRect(0, 0, w, h, 6);
        ctx.fillStyle = `rgba(11, 17, 32, ${0.8 + alphaBoost * 0.14})`;
        ctx.fill();
        ctx.lineWidth = 1.15;
        ctx.strokeStyle = `rgba(56, 189, 248, ${0.42 + pulse * 0.28})`;
        ctx.stroke();

        ctx.fillStyle = `rgba(37, 99, 235, ${0.68 + pulse * 0.25})`;
        ctx.fillRect(6, 7, w * 0.38, 3);

        ctx.fillStyle = `rgba(148, 163, 184, ${0.52 + pulse * 0.25})`;
        ctx.fillRect(6, 15, w - 12, 2.2);
        ctx.fillRect(6, 22, w - 15, 2.2);
        ctx.fillRect(6, 29, w - 18, 2.2);

        ctx.restore();
      };

      if (isDouble) {
        drawSheet(x + 8, y - 6, -0.18);
      }
      drawSheet(x, y, 0.1);
    };

    const startTime = performance.now();

    const renderFrame = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cx = width * centerXRatio;
      const cy = height * centerYRatio;

      for (const p of particles) {
        if (!reducedMotion) {
          p.x = (p.x + p.vx + 1) % 1;
          p.y = (p.y + p.vy + 1) % 1;
        }
        ctx.beginPath();
        ctx.arc(p.x * width, p.y * height, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(125, 211, 252, ${p.alpha})`;
        ctx.fill();
      }

      const coords = nodes.map((n) => {
        const t = reducedMotion ? 0 : elapsed;
        const a = n.angle + t * n.speed;
        const rx = width * n.radiusX;
        const ry = height * n.radiusY;
        const nx = cx + Math.cos(a) * rx + Math.sin(t * 0.6 + n.phase) * 10;
        const ny = cy + Math.sin(a) * ry + Math.cos(t * 0.5 + n.phase) * 10;
        const pulse = 0.5 + 0.5 * Math.sin(t * 1.4 + n.phase);
        return { x: nx, y: ny, node: n, pulse };
      });

      for (const item of coords) {
        const grad = ctx.createLinearGradient(cx, cy, item.x, item.y);
        grad.addColorStop(0, 'rgba(56, 189, 248, 0.45)');
        grad.addColorStop(0.55, 'rgba(37, 99, 235, 0.28)');
        grad.addColorStop(1, 'rgba(56, 189, 248, 0.16)');
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(item.x, item.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.1;
        ctx.stroke();

        if (!reducedMotion) {
          const travel = (elapsed * 0.36 + item.node.phase) % 1;
          const px = cx + (item.x - cx) * travel;
          const py = cy + (item.y - cy) * travel;
          ctx.beginPath();
          ctx.arc(px, py, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(186, 230, 253, 0.9)';
          ctx.fill();
        }
      }

      const haloRadius = Math.min(width, height) * 0.36;
      const halo = ctx.createRadialGradient(cx, cy, 8, cx, cy, haloRadius);
      halo.addColorStop(0, 'rgba(56, 189, 248, 0.42)');
      halo.addColorStop(0.45, 'rgba(37, 99, 235, 0.18)');
      halo.addColorStop(1, 'rgba(6, 9, 19, 0)');
      ctx.beginPath();
      ctx.arc(cx, cy, haloRadius, 0, Math.PI * 2);
      ctx.fillStyle = halo;
      ctx.fill();

      for (const item of coords) {
        drawDocumentCard(item.x, item.y, item.node.w, item.node.h, item.node.double, item.pulse);
      }

      if (hasMask) {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalCompositeOperation = 'destination-out';
        ctx.drawImage(maskCanvas, 0, 0);
        ctx.restore();
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    resize();
    const copyEl = document.querySelector('[data-hero-copy]');
    const ro = copyEl ? new ResizeObserver(() => resize()) : null;
    if (copyEl && ro) ro.observe(copyEl);
    window.addEventListener('resize', resize);
    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [centerXRatio, centerYRatio]);

  return <canvas ref={canvasRef} className={`block h-full w-full ${className}`} aria-hidden="true" />;
}
