"use client";

import { useEffect, useRef } from "react";
import { TULIP } from "@/assets/brand/tulip";

const HEIGHT = 101;
const WIDTH = 72;
const NOISE = 420;

/** Repeatable pseudo-random number in 0..1, so the scatter is the same on every visit. */
const hash = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => 1 - (1 - n) ** 3;

/**
 * The slogan, drawn: scattered dots gather into the tulip of the logo, from the
 * stem up, while the dots that belong to nothing fade away. Progress follows the scroll.
 */
export function Bloom({ children }: { children: React.ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = section.current;
    const surface = canvas.current;
    const context = surface?.getContext("2d");
    if (!host || !surface || !context) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let shown = -1;
    let frame = 0;

    const target = () => {
      if (still.matches) return 1;
      const box = host.getBoundingClientRect();
      const travel = box.height - window.innerHeight;
      // Start while the section is still entering; finish before it lets go.
      const lead = window.innerHeight * 0.45;
      return clamp((lead - box.top) / (travel * 0.82 + lead));
    };

    const draw = (progress: number) => {
      const narrow = width < 800;
      const rtl = document.documentElement.dir === "rtl";
      const size = narrow ? Math.min(height * 0.5, width * 1.05) : Math.min(height * 0.78, width * 0.52);
      const unit = size / HEIGHT;
      const centre = narrow ? 0.5 : rtl ? 0.26 : 0.74;
      const left = width * centre - (WIDTH * unit) / 2;
      const top = narrow ? height * 0.95 - size : (height - size) / 2 + height * 0.03;

      context.clearRect(0, 0, width, height);
      context.fillStyle = "#ff7a40";

      context.beginPath();
      TULIP.forEach(([x, y, r], i) => {
        const order = 1 - y / HEIGHT; // the foot of the stem settles first
        const t = ease(clamp((progress - order * 0.55) / 0.45));
        const px = hash(i) * width * (1 - t) + (left + x * unit) * t;
        const py = hash(i + 900) * height * (1 - t) + (top + y * unit) * t;
        const radius = Math.max(1.1, r * unit * (0.28 + 0.72 * t));
        context.moveTo(px + radius, py);
        context.arc(px, py, radius, 0, Math.PI * 2);
      });
      context.fill();

      for (let i = 0; i < NOISE; i++) {
        const alpha = 0.75 * (1 - clamp((progress - hash(i + 50) * 0.55) / 0.3));
        if (alpha <= 0) continue;
        context.globalAlpha = alpha;
        context.beginPath();
        context.arc(hash(i + 2000) * width, hash(i + 3000) * height, 1.2 + hash(i + 4000) * 2, 0, Math.PI * 2);
        context.fill();
      }
      context.globalAlpha = 1;
    };

    const tick = () => {
      frame = 0;
      const goal = target();
      const next = shown < 0 || still.matches ? goal : shown + (goal - shown) * 0.16;
      const settled = Math.abs(goal - next) < 0.0008;
      shown = settled ? goal : next;
      draw(shown);
      if (!settled) request();
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = surface.clientWidth;
      height = surface.clientHeight;
      surface.width = Math.round(width * ratio);
      surface.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      request();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(surface);
    window.addEventListener("scroll", request, { passive: true });
    still.addEventListener("change", request);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", request);
      still.removeEventListener("change", request);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={section} className="bloom">
      <div className="bloom-stage">
        <canvas ref={canvas} aria-hidden="true" />
        <div className="wrap">{children}</div>
      </div>
    </section>
  );
}
