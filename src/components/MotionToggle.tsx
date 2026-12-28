"use client";

import { togglePaused, usePaused, usePrefersStill } from "@/lib/motion";

/** Stops and restarts the moving backgrounds. */
export function MotionToggle({ pause, play }: { pause: string; play: string }) {
  const paused = usePaused();
  const still = usePrefersStill();
  if (still) return null;
  return (
    <button type="button" className="motion-toggle" onClick={togglePaused}>
      <svg viewBox="0 0 12 12" width="12" height="12" fill="currentColor" aria-hidden="true">
        {paused ? <path d="M2 0v12l10-6z" /> : <path d="M1 0h3.5v12H1zM7.5 0H11v12H7.5z" />}
      </svg>
      <span>{paused ? play : pause}</span>
    </button>
  );
}
