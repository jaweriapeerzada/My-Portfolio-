"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  sparkle: boolean;
  start: number;
  life: number;
};

const COLORS = ["#ad7afb", "#ead6ff", "#fffaff", "#f4d98b"];

/** Sparkle trail that follows the mouse (desktop, no reduced-motion only). */
export default function Glitter() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const eligible =
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches && window.matchMedia("(pointer: fine)").matches;
    const context = canvas.getContext("2d");
    if (!eligible || !context) {
      canvas.style.display = "none";
      return;
    }
    const ctx: CanvasRenderingContext2D = context;

    const particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastBurst = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width);
      canvas.height = Math.round(height);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, width, height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        const progress = (now - p.start) / p.life;
        if (progress >= 1) {
          particles.splice(i, 1);
          continue;
        }
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.985;
        p.vy *= 0.985;
        ctx.globalAlpha = Math.sin(progress * Math.PI) * (1 - progress * 0.25);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        if (p.sparkle) {
          const s = p.size;
          ctx.moveTo(p.x, p.y - s * 1.8);
          ctx.lineTo(p.x + s * 0.45, p.y);
          ctx.lineTo(p.x, p.y + s * 1.8);
          ctx.lineTo(p.x - s * 0.45, p.y);
          ctx.closePath();
        } else {
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        }
        ctx.fill();
        ctx.globalAlpha = 1;
      }
      if (particles.length) {
        frame = requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, width, height);
        frame = 0;
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      const now = performance.now();
      if (event.pointerType === "touch" || now - lastBurst < 70) return;
      lastBurst = now;
      for (let i = 0; i < 2; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.25 + Math.random() * 0.75;
        particles.push({
          x: event.clientX + (Math.random() - 0.5) * 8,
          y: event.clientY + (Math.random() - 0.5) * 8,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 0.8 + Math.random() * 1.7,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          sparkle: Math.random() > 0.35,
          start: now,
          life: 420 + Math.random() * 260,
        });
      }
      if (particles.length > 32) particles.splice(0, particles.length - 32);
      if (!frame) frame = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={ref} className="scroll-glitter" aria-hidden="true" />;
}
