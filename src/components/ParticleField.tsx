"use client";

import { useEffect, useRef } from "react";

/**
 * Interactive particle field — a grid of dots that drift gently and are
 * repelled by the cursor (push away, spring back). Cheap, smooth, playful.
 * Canvas-based so it stays fast even with hundreds of points.
 */
export function ParticleField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    type P = { ox: number; oy: number; x: number; y: number; vx: number; vy: number; r: number };
    let pts: P[] = [];
    const mouse = { x: -9999, y: -9999 };

    function build() {
      const parent = canvas!.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      canvas!.style.width = `${w}px`;
      canvas!.style.height = `${h}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      const gap = w < 640 ? 34 : 28;
      pts = [];
      for (let y = gap / 2; y < h; y += gap) {
        for (let x = gap / 2; x < w; x += gap) {
          pts.push({ ox: x, oy: y, x, y, vx: 0, vy: 0, r: Math.random() * 1.1 + 0.6 });
        }
      }
    }

    function frame() {
      ctx!.clearRect(0, 0, w, h);
      const R = 130; // repel radius
      for (const p of pts) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < R && dist > 0.01) {
          const force = (1 - dist / R) * 5.5;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }
        // spring back to origin
        p.vx += (p.ox - p.x) * 0.045;
        p.vy += (p.oy - p.y) * 0.045;
        p.vx *= 0.82;
        p.vy *= 0.82;
        p.x += p.vx;
        p.y += p.vy;

        const disp = Math.min(Math.hypot(p.x - p.ox, p.y - p.oy) / 40, 1);
        // base ink dots; energized ones glow yellow
        if (disp > 0.08) {
          ctx!.fillStyle = `rgba(255, 196, 0, ${0.5 + disp * 0.5})`;
          ctx!.beginPath();
          ctx!.arc(p.x, p.y, p.r + disp * 2.2, 0, Math.PI * 2);
          ctx!.fill();
        } else {
          ctx!.fillStyle = "rgba(20, 19, 12, 0.16)";
          ctx!.beginPath();
          ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx!.fill();
        }
      }
      raf = requestAnimationFrame(frame);
    }

    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const rect = canvas!.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    build();
    if (reduce) {
      // static single paint
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        ctx.fillStyle = "rgba(20, 19, 12, 0.16)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      raf = requestAnimationFrame(frame);
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerleave", onLeave);
    }
    const onResize = () => build();
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden />;
}
