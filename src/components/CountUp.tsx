"use client";

import { useEffect, useRef } from "react";
import { prefersStill } from "@/lib/motion";

const DURATION = 1600;

/** Counts a figure such as "+225.7%" up from zero the first time it scrolls into view. */
export function CountUp({ value }: { value: string }) {
  const node = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = node.current;
    const match = value.match(/^(\D*)([\d.]+)(.*)$/);
    if (!element || !match || prefersStill() || element.getBoundingClientRect().top < window.innerHeight) return;
    const [, before, digits, after] = match;
    const decimals = digits.split(".")[1]?.length ?? 0;
    const write = (part: number) => {
      element.textContent = part < 1 ? before + (Number(digits) * part).toFixed(decimals) + after : value;
    };
    let frame = 0;
    write(0);
    const sight = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        sight.disconnect();
        const began = performance.now();
        const tick = (now: number) => {
          const part = Math.min(1, Math.max(0, now - began) / DURATION);
          write(1 - (1 - part) ** 4);
          if (part < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    sight.observe(element);
    return () => {
      sight.disconnect();
      cancelAnimationFrame(frame);
      element.textContent = value;
    };
  }, [value]);

  return (
    <bdi dir="ltr">
      <span className="hidden-text">{value}</span>
      <span ref={node} aria-hidden="true">
        {value}
      </span>
    </bdi>
  );
}
