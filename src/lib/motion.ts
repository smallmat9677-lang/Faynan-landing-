"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";
const listeners = new Set<() => void>();
let paused = false;

/** Whether the visitor stopped the moving backgrounds with the button. */
export const isPaused = () => paused;

export function togglePaused() {
  paused = !paused;
  listeners.forEach((listener) => listener());
}

export function onMotionChange(listener: () => void) {
  listeners.add(listener);
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", listener);
  return () => {
    listeners.delete(listener);
    media.removeEventListener("change", listener);
  };
}

export const usePaused = () => useSyncExternalStore(onMotionChange, isPaused, () => false);

/** The operating system's "reduce motion" setting. Nothing moves by itself when it is on. */
export const prefersStill = () => window.matchMedia(QUERY).matches;
export const usePrefersStill = () => useSyncExternalStore(onMotionChange, prefersStill, () => false);
