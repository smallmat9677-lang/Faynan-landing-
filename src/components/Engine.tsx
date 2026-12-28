"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/content";
import { isPaused, onMotionChange, prefersStill } from "@/lib/motion";
import { GROWTH, TULIP_HEIGHT, TULIP_WIDTH } from "@/lib/tulip";

type Order = "campaigns" | "foundation";
type Dot = {
  /** Distance along the engine, 0 to 1, and offset across it, -1 to 1. */
  u: number;
  v: number;
  speed: number;
  gate: number;
  state: "flow" | "leak" | "land" | "rest";
  age: number;
  slot: number;
  from: [number, number];
};

const GATES = [0.2, 0.37, 0.54];
const ARRIVE = 0.62;
const TULIP_AT = 0.84;
const ORANGE = "#ff7a40";
const INK = "#0b0a12";
/** Share of attention lost at each gate. An illustration of the argument, not measured data. */
const LOSS: Record<Order, number> = { campaigns: 0.55, foundation: 0.05 };
/** Seconds before the picture moves on from campaigns to foundation by itself. */
const SWITCH_AFTER = 9;

const ease = (n: number) => 1 - (1 - Math.min(1, Math.max(0, n))) ** 3;

/**
 * Faynan's argument as a picture. Dots of attention run through the website, the CRM
 * and the sales team. With campaigns first most of them leak out and the few that
 * arrive fade. With the foundation first they add up to the tulip of the logo.
 */
export function Engine({ t }: { t: Dictionary["home"]["engine"] }) {
  const surface = useRef<HTMLCanvasElement>(null);
  const [order, setOrder] = useState<Order>("campaigns");
  const current = useRef<Order>("campaigns");
  const touched = useRef(false);
  const restart = useRef<() => void>(() => {});

  const choose = (next: Order) => {
    touched.current = true;
    current.current = next;
    setOrder(next);
    restart.current();
  };

  useEffect(() => {
    const canvas = surface.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let width = 0;
    let height = 0;
    let dots: Dot[] = [];
    let taken = new Set<number>();
    let due = 0;
    let clock = 0;
    let last = 0;
    let frame = 0;
    let inView = false;

    const upright = () => width < 700;
    const place = (u: number, v: number): [number, number] => {
      if (upright()) return [width / 2 + v * width * 0.3, u * height];
      const x = u * width;
      return [document.documentElement.dir === "rtl" ? width - x : x, height / 2 + v * height * 0.34];
    };
    const flower = () => {
      const size = upright() ? Math.min(width * 0.78, height * 0.32) : Math.min(height * 0.9, width * 0.34);
      const [x, y] = place(TULIP_AT, 0);
      const unit = size / TULIP_HEIGHT;
      return { unit, left: x - (TULIP_WIDTH * unit) / 2, top: y - size / 2 };
    };

    const draw = () => {
      const { unit, left, top } = flower();
      const circle = (x: number, y: number, r: number) => {
        context.moveTo(x + r, y);
        context.arc(x, y, r, 0, Math.PI * 2);
      };
      context.clearRect(0, 0, width, height);

      // The flower that could be there.
      context.fillStyle = INK;
      context.globalAlpha = 0.09;
      context.beginPath();
      GROWTH.forEach(([x, y, r]) => circle(left + x * unit, top + y * unit, r * unit));
      context.fill();

      // The gates: open channels when the foundation is built, gaps when it is not.
      const built = current.current === "foundation";
      context.globalAlpha = built ? 0.9 : 0.35;
      context.strokeStyle = INK;
      context.lineWidth = 1.5;
      context.setLineDash(built ? [] : [3, 7]);
      GATES.forEach((gate) => {
        const reach = built ? 0.5 : 0.95;
        for (const side of [-1, 1]) {
          const [x1, y1] = place(gate, side * reach);
          const [x2, y2] = place(gate, side * 1.18);
          context.beginPath();
          context.moveTo(x1, y1);
          context.lineTo(x2, y2);
          context.stroke();
        }
      });
      context.setLineDash([]);

      const small = Math.max(1.8, unit * 0.55);
      for (const dot of dots) {
        const [x, y] = place(dot.u, dot.v);
        context.fillStyle = dot.state === "leak" ? INK : ORANGE;
        context.globalAlpha = dot.state === "leak" ? 0.5 * Math.max(0, 1 - dot.age / 1.5) : Math.min(1, dot.age * 3);
        let at: [number, number] = [x, y];
        let radius = small;
        if (dot.state === "leak") {
          const drop = 90 * dot.age * dot.age + 14 * dot.age;
          at = upright() ? [x + Math.sign(dot.v || 1) * drop, y] : [x, y + drop];
        } else if (dot.state === "land" || dot.state === "rest") {
          const [sx, sy, sr] = GROWTH[dot.slot];
          const part = dot.state === "rest" ? 1 : ease(dot.age / 1.1);
          at = [
            dot.from[0] + (left + sx * unit - dot.from[0]) * part,
            dot.from[1] + (top + sy * unit - dot.from[1]) * part,
          ];
          radius = small + (sr * unit - small) * part;
          context.globalAlpha = dot.state === "rest" && !built ? Math.max(0, 1 - Math.max(0, dot.age - 1.5) / 1.5) : 1;
        }
        context.beginPath();
        circle(at[0], at[1], Math.max(0.6, radius));
        context.fill();
      }
      context.globalAlpha = 1;
    };

    const step = (seconds: number) => {
      const now = current.current;
      const full = taken.size >= GROWTH.length;
      due += seconds * (full ? 9 : 44);
      while (due >= 1) {
        due -= 1;
        const v = (Math.random() + Math.random() - 1) * 1.05;
        dots.push({
          u: -0.02,
          v,
          speed: 0.13 + Math.random() * 0.06,
          gate: 0,
          state: "flow",
          age: 0,
          slot: -1,
          from: [0, 0],
        });
      }
      for (const dot of dots) {
        dot.age += seconds;
        if (dot.state === "flow") {
          dot.u += dot.speed * seconds;
          if (now === "foundation") dot.v -= dot.v * seconds * 0.55;
          if (dot.gate < GATES.length && dot.u >= GATES[dot.gate]) {
            dot.gate += 1;
            if (Math.random() < LOSS[now]) {
              dot.state = "leak";
              dot.age = 0;
            }
          } else if (dot.u >= ARRIVE) {
            let slot = -1;
            if (now === "foundation") slot = GROWTH.findIndex((_, i) => !taken.has(i));
            if (slot < 0) slot = Math.floor(Math.random() * GROWTH.length);
            taken.add(slot);
            dot.from = place(dot.u, dot.v);
            Object.assign(dot, { state: "land", age: 0, slot });
          }
        } else if (dot.state === "land" && dot.age >= 1.1) {
          dot.state = "rest";
          dot.age = 0;
        }
      }
      const settled = new Set<number>();
      dots = dots.filter((dot) => {
        if (dot.state === "leak") return dot.age < 1.5;
        if (dot.state !== "rest") return true;
        if (now === "campaigns") return dot.age < 3;
        if (settled.has(dot.slot)) return false; // a full flower keeps one dot per place
        settled.add(dot.slot);
        return true;
      });
      if (now === "campaigns") taken = new Set(dots.filter((dot) => dot.slot >= 0).map((dot) => dot.slot));
    };

    /** One finished picture, for visitors who prefer no motion. */
    const settle = () => {
      dots = [];
      taken = new Set();
      for (let i = 0; i < 60 * 24; i++) step(1 / 60);
      draw();
    };

    const tick = (time: number) => {
      frame = 0;
      if (!inView || isPaused() || prefersStill()) return;
      const seconds = Math.min(0.05, last ? (time - last) / 1000 : 0);
      last = time;
      clock += seconds;
      if (!touched.current && current.current === "campaigns" && clock > SWITCH_AFTER) {
        current.current = "foundation";
        setOrder("foundation");
        restart.current();
      }
      step(seconds);
      draw();
      frame = requestAnimationFrame(tick);
    };
    const run = () => {
      if (prefersStill()) return settle();
      if (!frame) {
        last = 0;
        frame = requestAnimationFrame(tick);
      }
    };
    restart.current = () => {
      // Dots still on their way carry on under the new order; the flower starts again.
      dots = dots.filter((dot) => dot.state === "flow" || dot.state === "leak");
      taken = new Set();
      if (prefersStill()) settle();
      else if (isPaused()) draw();
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (prefersStill()) settle();
      else draw();
    });
    const sight = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) run();
      },
      { threshold: 0.25 },
    );
    resize.observe(canvas);
    sight.observe(canvas);
    const forget = onMotionChange(run);
    return () => {
      resize.disconnect();
      sight.disconnect();
      forget();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="engine-stage">
      <div className="engine-picture">
        <canvas ref={surface} aria-hidden="true" />
        <ol className="engine-gates">
          {t.gates.map((gate) => (
            <li key={gate}>{gate}</li>
          ))}
          <li>{t.end}</li>
        </ol>
      </div>
      <div className="engine-orders" role="group" aria-label={t.choose}>
        {(["campaigns", "foundation"] as const).map((key) => (
          <button key={key} type="button" aria-pressed={order === key} onClick={() => choose(key)}>
            <strong>{t[key].name}</strong>
            <span>{t[key].caption}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
