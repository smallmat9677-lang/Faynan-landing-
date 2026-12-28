"use client";

import { useEffect, useRef, useState } from "react";
import { isPaused, onMotionChange, prefersStill } from "@/lib/motion";
import { SCENES, type SceneKey, type View } from "@/lib/scenes";
import { GROWTH } from "@/lib/tulip";

type State = { name: string; caption?: string; labels?: string[] };
type Props = {
  scene: SceneKey;
  /** The quiet and the accent colour of the dots, as #rrggbb. */
  colors: readonly [string, string];
  states: State[];
  /** What the buttons choose, for screen readers. Without it there are no buttons, only the picture. */
  choose?: string;
  /** Start again after the last state. */
  loop?: boolean;
  /** Controlled use: the state shown, and what to do when the scene moves on by itself. */
  state?: number;
  onState?: (state: number) => void;
  /** Seconds before the picture moves on, until its last state or a visitor's choice. */
  pause?: number;
};
type Dot = { x: number; y: number; r: number; tone: number; alpha: number; pull: number };

const SHADES = 24;
const mix = ([from, to]: readonly [string, string]) => {
  const parts = (hex: string) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));
  const [a, b] = [parts(from), parts(to)];
  return Array.from({ length: SHADES + 1 }, (_, i) => {
    const [red, green, blue] = a.map((channel, k) => Math.round(channel + ((b[k] - channel) * i) / SHADES));
    return `rgb(${red} ${green} ${blue})`;
  });
};

/** A picture of moving dots that rearranges itself when its state changes, see lib/scenes.ts. */
export function DotScene({ scene, colors, states, choose, loop, state, onState, pause = 9 }: Props) {
  const surface = useRef<HTMLCanvasElement>(null);
  const [own, setOwn] = useState(0);
  const shown = state ?? own;
  const touched = useRef(false);
  const move = useRef<(next: number) => void>(() => {});
  const live = useRef({ onState, controlled: state !== undefined });
  const [quiet, accent] = colors;

  useEffect(() => {
    live.current = { onState, controlled: state !== undefined };
  });
  useEffect(() => move.current(shown), [shown]);

  useEffect(() => {
    const canvas = surface.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const { dots: count, place, square, ghost } = SCENES[scene];
    const shades = mix([quiet, accent]);
    const view: View = { width: 0, height: 0, time: 0, since: 0, state: 0, mirrored: false };
    let dots: Dot[] = [];
    let last = 0;
    let frame = 0;
    let inView = false;

    const settle = () => {
      dots = Array.from({ length: count }, (_, i) => {
        const [x, y, r, tone, alpha] = place(i, view);
        return { x, y, r, tone, alpha, pull: 2.6 + ((i * 7919) % 97) / 30 };
      });
    };
    const step = (seconds: number) => {
      view.time += seconds;
      view.since += seconds;
      dots.forEach((dot, i) => {
        const [x, y, r, tone, alpha] = place(i, view);
        const part = 1 - Math.exp(-dot.pull * seconds);
        // A dot that cannot be seen goes straight to where it starts next.
        const near = dot.alpha < 0.03 ? 1 : part;
        dot.x += (x - dot.x) * near;
        dot.y += (y - dot.y) * near;
        dot.r += (r - dot.r) * near;
        dot.tone += (tone - dot.tone) * part;
        dot.alpha += (alpha - dot.alpha) * Math.min(1, part * 1.8);
      });
    };
    const draw = () => {
      const { width, height, mirrored } = view;
      context.clearRect(0, 0, width, height);
      const shape = (x: number, y: number, r: number) => {
        const at = mirrored ? width - x : x;
        context.beginPath();
        if (square) context.rect(at - r, y - r, r * 2, r * 2);
        else context.arc(at, y, r, 0, Math.PI * 2);
        context.fill();
      };
      const missing = ghost?.(view);
      if (missing) {
        context.fillStyle = shades[0];
        context.globalAlpha = 0.16;
        for (const [x, y, r] of GROWTH) {
          const across = mirrored ? 72 - x : x;
          shape(missing.left + across * missing.unit, missing.top + y * missing.unit, r * missing.unit);
        }
      }
      for (const dot of dots) {
        if (dot.alpha < 0.02) continue;
        context.globalAlpha = Math.min(1, dot.alpha);
        context.fillStyle = shades[Math.round(Math.min(1, Math.max(0, dot.tone)) * SHADES)];
        shape(dot.x, dot.y, Math.max(0.5, dot.r));
      }
      context.globalAlpha = 1;
    };
    /** One finished picture, for visitors who prefer no motion. */
    const finish = () => {
      Object.assign(view, { since: 30, time: 30 });
      settle();
      draw();
    };

    const advance = () => {
      const { controlled, onState: tell } = live.current;
      const next = loop ? (view.state + 1) % states.length : view.state + 1;
      if (next >= states.length) return;
      if (controlled) tell?.(next);
      else setOwn(next);
    };
    const tick = (now: number) => {
      frame = 0;
      if (!inView || isPaused() || prefersStill()) return;
      const seconds = Math.min(0.05, last ? (now - last) / 1000 : 0);
      last = now;
      step(seconds);
      draw();
      if (!touched.current && view.since > pause) {
        view.since = 0;
        advance();
      }
      frame = requestAnimationFrame(tick);
    };
    const run = () => {
      if (prefersStill()) return finish();
      if (!frame && inView) {
        last = 0;
        frame = requestAnimationFrame(tick);
      }
    };
    move.current = (next) => {
      if (next === view.state) return;
      view.state = next;
      view.since = 0;
      // Without motion the new picture is simply there.
      if (prefersStill() || isPaused()) finish();
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      view.width = canvas.clientWidth;
      view.height = canvas.clientHeight;
      view.mirrored = document.documentElement.dir === "rtl";
      canvas.width = Math.round(view.width * ratio);
      canvas.height = Math.round(view.height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (prefersStill()) return finish();
      settle();
      draw();
    });
    const sight = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        run();
      },
      { threshold: 0.2 },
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
  }, [scene, quiet, accent, states.length, loop, pause]);

  const picture = (
    <div className="scene-picture" data-scene={scene} data-state={shown} aria-hidden="true">
      <canvas ref={surface} />
      {states.map(({ name, labels }, i) =>
        labels ? (
          <ol key={name} data-shown={i === shown}>
            {labels.map((label, k) => (
              <li key={label} style={{ insetInlineStart: `${SCENES[scene].at[i][k]}%` }}>
                {label}
              </li>
            ))}
          </ol>
        ) : null,
      )}
    </div>
  );
  if (!choose) return picture;

  return (
    <div className="scene">
      {picture}
      <div className="scene-choices" role="group" aria-label={choose} data-count={states.length}>
        {states.map(({ name, caption }, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={i === shown}
            onClick={() => {
              touched.current = true;
              setOwn(i);
              onState?.(i);
            }}
          >
            <strong>{name}</strong>
            <span>{caption}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
