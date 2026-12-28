"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { onMotionChange, prefersStill } from "@/lib/motion";

/**
 * Runs the scroll animations described in motion.css.
 *
 * [data-reveal]   waits in its starting state until it scrolls into view, once.
 *                 With a [data-reveal-when] inside, it waits for that element instead.
 * [data-progress] receives --p, from 0 as it enters the screen to 1 as it leaves.
 *
 * Only elements still below the screen are ever hidden, and only by this script,
 * so the page is complete without it.
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const reveals = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
    const tracked = [...document.querySelectorAll<HTMLElement>("[data-progress]")];
    const show = (element: Element) => element.removeAttribute("data-wait");

    const sight = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          show(entry.target.closest("[data-reveal]")!);
          sight.unobserve(entry.target);
        }),
      { rootMargin: "0px 0px -14% 0px" },
    );

    let frame = 0;
    const measure = () => {
      frame = 0;
      const screen = window.innerHeight;
      const boxes = tracked.map((element) => element.getBoundingClientRect());
      boxes.forEach((box, i) => {
        if (box.bottom < -screen || box.top > screen * 2) return;
        const progress = (screen - box.top) / (screen + box.height);
        tracked[i].style.setProperty("--p", Math.min(1, Math.max(0, progress)).toFixed(4));
      });
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    const start = () => {
      if (prefersStill()) {
        sight.disconnect();
        reveals.forEach(show);
        tracked.forEach((element) => element.style.removeProperty("--p"));
        window.removeEventListener("scroll", request);
        window.removeEventListener("resize", request);
        return;
      }
      reveals.forEach((element) => {
        if (element.getBoundingClientRect().top < window.innerHeight) return;
        element.setAttribute("data-wait", "");
        sight.observe(element.querySelector("[data-reveal-when]") ?? element);
      });
      window.addEventListener("scroll", request, { passive: true });
      window.addEventListener("resize", request);
      measure();
    };

    start();
    let still = prefersStill();
    const forget = onMotionChange(() => {
      if (still === prefersStill()) return;
      still = prefersStill();
      start();
    });
    return () => {
      forget();
      sight.disconnect();
      reveals.forEach(show);
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, [pathname]);

  return null;
}
