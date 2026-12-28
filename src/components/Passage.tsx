"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { isPaused, prefersStill } from "@/lib/motion";
import { GROWTH, TULIP_HEIGHT, TULIP_WIDTH } from "@/lib/tulip";
import { worldOf, type World } from "@/lib/worlds";

type Journey = { from: string; world: World; start: number };

/** Milliseconds: the screen covers the old page, the flower is complete, the screen has opened again. */
const COVERED = 240;
const BUILT = 1050;
const OPENED = 520;
/** If a page never arrives, the visitor gets the old one back. */
const GIVE_UP = 12000;

/** Outside the component, because changing the language replaces the whole layout halfway. */
let underway: Journey | null = null;

const chance = (i: number, salt: number) => {
  const n = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return n - Math.floor(n);
};
const ease = (n: number) => 1 - (1 - Math.min(1, Math.max(0, n))) ** 3;

/** The address of a plain click on a link to another page of this site, or null. */
function destination(event: MouseEvent) {
  if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
    return null;
  const link = (event.target as Element).closest?.("a");
  if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download")) return null;
  const url = new URL(link.href, location.href);
  if (url.origin !== location.origin || !/^\/(en|ar)(\/[^.]*)?$/.test(url.pathname)) return null;
  return url.pathname === location.pathname ? null : url;
}

/**
 * The moment between two pages. Dots gather into the flower of the logo, in the colours
 * of the page that is coming, and drift apart again when it is there. On a slow
 * connection the flower waits. Visitors who prefer less motion go straight to the page.
 */
export function Passage() {
  const router = useRouter();
  const pathname = usePathname();
  const surface = useRef<HTMLCanvasElement>(null);
  const [journey, setJourney] = useState(() => underway);
  const [continued] = useState(() => underway !== null);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (underway) return event.preventDefault();
      const url = destination(event);
      if (!url || prefersStill() || isPaused()) return;
      event.preventDefault();
      const href = url.pathname + url.search + url.hash;
      router.prefetch(href);
      underway = { from: location.pathname, world: worldOf(url.pathname), start: performance.now() };
      setLeaving(false);
      setJourney(underway);
      setTimeout(() => router.push(href, { transitionTypes: ["passage"] }), COVERED);
    };
    // Before the links themselves, which would change the page at once.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  // Opens once the new page is there and the flower is complete.
  useEffect(() => {
    if (!journey) return;
    const since = performance.now() - journey.start;
    const arrived = pathname !== journey.from;
    const open = setTimeout(() => setLeaving(true), Math.max(0, (arrived ? BUILT : GIVE_UP) - since));
    return () => clearTimeout(open);
  }, [journey, pathname]);

  useEffect(() => {
    if (!leaving) return;
    underway = null;
    const end = setTimeout(() => setJourney(null), OPENED);
    return () => clearTimeout(end);
  }, [leaving]);

  useEffect(() => {
    const canvas = surface.current;
    const context = canvas?.getContext("2d");
    if (!journey || !canvas || !context) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context.scale(ratio, ratio);

    const size = Math.min(height * 0.4, width * 0.72, 380);
    const unit = size / TULIP_HEIGHT;
    const left = (width - TULIP_WIDTH * unit) / 2;
    const top = (height - size) / 2;
    const reach = Math.max(width, height) * 0.5;
    const [quiet, accent] = journey.world.dots;
    let released = 0;
    let frame = 0;

    const draw = (now: number) => {
      const time = now - journey.start;
      if (canvas.dataset.release && !released) released = now;
      const gone = released ? (now - released) / OPENED : 0;
      context.clearRect(0, 0, width, height);
      GROWTH.forEach(([x, y, r], i) => {
        // From the foot of the stem upwards, every dot a little out of step.
        const begin = (i / GROWTH.length) * 430 + chance(i, 1) * 110;
        const part = ease((time - begin) / 460);
        if (!part) return;
        const angle = chance(i, 2) * Math.PI * 2;
        const far = (0.35 + chance(i, 3) * 0.65) * reach * (1 - part);
        const sway = Math.sin(now * 0.0016 + y * 0.03) * (1 - y / TULIP_HEIGHT) * 1.6 * unit;
        const drift = gone * gone * (60 + chance(i, 4) * 220);
        const atX = left + x * unit + sway + Math.cos(angle) * far + Math.cos(angle) * drift;
        const atY = top + y * unit + Math.sin(angle) * far * 0.8 - drift * (0.5 + chance(i, 5));
        context.globalAlpha = Math.min(1, part * 1.5) * Math.max(0, 1 - gone * 1.1);
        context.fillStyle = part < 0.7 && i % 3 === 0 ? quiet : accent;
        context.beginPath();
        context.arc(atX, atY, r * unit * (0.5 + 0.5 * part), 0, Math.PI * 2);
        context.fill();
      });
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [journey]);

  if (!journey) return null;
  return (
    <div
      className={`passage ${journey.world.name}`}
      data-continued={continued || undefined}
      data-leaving={leaving || undefined}
      aria-hidden="true"
    >
      <canvas ref={surface} data-release={leaving || undefined} />
    </div>
  );
}
