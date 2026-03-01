'use client';

import { useEffect, useRef } from 'react';

interface OrbitalRing {
  radius: number;
  speed: number; // degrees per frame
  offset: number; // starting angle
  opacity: number;
  strokeWidth: number;
  dashed: boolean;
  dashArray: string;
  planetR: number;
  planetOpacity: number;
}

export default function SolarBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let angle = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const rings: OrbitalRing[] = [
      {
        radius: 0.18,
        speed: 0.0008,
        offset: 0,
        opacity: 0.18,
        strokeWidth: 0.8,
        dashed: false,
        dashArray: '',
        planetR: 3,
        planetOpacity: 0.7,
      },
      {
        radius: 0.26,
        speed: 0.0005,
        offset: 1.2,
        opacity: 0.12,
        strokeWidth: 0.6,
        dashed: true,
        dashArray: '6,12',
        planetR: 2.5,
        planetOpacity: 0.5,
      },
      {
        radius: 0.36,
        speed: 0.0003,
        offset: 2.5,
        opacity: 0.09,
        strokeWidth: 0.5,
        dashed: false,
        dashArray: '',
        planetR: 4,
        planetOpacity: 0.6,
      },
      {
        radius: 0.48,
        speed: 0.0002,
        offset: 0.8,
        opacity: 0.07,
        strokeWidth: 0.4,
        dashed: true,
        dashArray: '4,20',
        planetR: 2,
        planetOpacity: 0.4,
      },
      {
        radius: 0.62,
        speed: 0.00013,
        offset: 4.0,
        opacity: 0.05,
        strokeWidth: 0.3,
        dashed: false,
        dashArray: '',
        planetR: 3.5,
        planetOpacity: 0.3,
      },
      {
        radius: 0.8,
        speed: 0.00008,
        offset: 1.8,
        opacity: 0.04,
        strokeWidth: 0.3,
        dashed: true,
        dashArray: '3,30',
        planetR: 2,
        planetOpacity: 0.25,
      },
    ];

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      angle += 1;

      // Center point — slightly off-center for elegance
      const cx = canvas.width * 0.5;
      const cy = canvas.height * 0.52;
      const base = Math.min(canvas.width, canvas.height);

      // Draw sun core
      ctx.beginPath();
      ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      ctx.fill();

      // Sun glow
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 60);
      glow.addColorStop(0, 'rgba(255,255,255,0.06)');
      glow.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.beginPath();
      ctx.arc(cx, cy, 60, 0, Math.PI * 2);
      ctx.fillStyle = glow;
      ctx.fill();

      for (const ring of rings) {
        const r = ring.radius * base;
        const a = angle * ring.speed + ring.offset;

        // Draw orbit ring
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255,255,255,${ring.opacity})`;
        ctx.lineWidth = ring.strokeWidth;
        if (ring.dashed) {
          const parts = ring.dashArray.split(',').map(Number);
          ctx.setLineDash(parts);
        } else {
          ctx.setLineDash([]);
        }
        ctx.stroke();
        ctx.setLineDash([]);

        // Draw planet
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r;
        ctx.beginPath();
        ctx.arc(px, py, ring.planetR, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${ring.planetOpacity})`;
        ctx.fill();

        // Planet trail
        for (let t = 1; t <= 6; t++) {
          const ta = a - t * 0.04;
          const tx = cx + Math.cos(ta) * r;
          const ty = cy + Math.sin(ta) * r;
          ctx.beginPath();
          ctx.arc(tx, ty, ring.planetR * (1 - t * 0.13), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${ring.planetOpacity * (1 - t / 7) * 0.3})`;
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
}
