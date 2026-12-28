"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { togglePaused, usePaused, usePrefersStill } from "@/lib/motion";

type Props = {
  /** File name in public/films, without size and extension. */
  name: string;
  /** The film's first frame. It is all that shows until the film is ready, and for visitors who prefer less motion. */
  poster: StaticImageData;
  labels: { pauseMotion: string; playMotion: string };
  eager?: boolean;
  /** Horizontal point of the picture to keep in view on narrow screens, in percent. */
  focus?: number;
};

/**
 * A silent looping film behind a section. Its first and last frames are the same
 * picture, so the loop has no visible seam. Mirrors itself in right-to-left layouts.
 *
 * The film is fetched whole and played from memory: Cloudflare's static hosting does
 * not answer byte-range requests, which Safari needs in order to stream a video.
 */
export function Film({ name, poster, labels, eager, focus = 50 }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const paused = usePaused();
  const still = usePrefersStill();
  const [source, setSource] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const [started, setStarted] = useState(false);

  // Fetch once the section is near the screen, after the page itself has loaded.
  useEffect(() => {
    const element = host.current;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (!element || still || connection?.saveData) return;
    const cancel = new AbortController();
    let url = "";

    const load = async () => {
      const size = window.innerWidth * Math.min(window.devicePixelRatio, 2) > 1300 ? 1080 : 720;
      const webm = document.createElement("video").canPlayType('video/webm; codecs="vp9"') === "probably";
      try {
        const response = await fetch(`/films/${name}-${size}.${webm ? "webm" : "mp4"}`, { signal: cancel.signal });
        if (!response.ok) return;
        url = URL.createObjectURL(await response.blob());
        if (cancel.signal.aborted) URL.revokeObjectURL(url);
        else setSource(url);
      } catch {
        // The still picture stays.
      }
    };
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        if (document.readyState === "complete") load();
        else
          window.addEventListener("load", load, {
            once: true,
            signal: cancel.signal,
          });
      },
      { rootMargin: "80% 0px" },
    );
    const inView = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    near.observe(element);
    inView.observe(element);
    return () => {
      cancel.abort();
      near.disconnect();
      inView.disconnect();
      if (url) URL.revokeObjectURL(url);
      setSource(null);
      setStarted(false);
    };
  }, [name, still]);

  useEffect(() => {
    const element = video.current;
    if (!element || !source) return;
    if (visible && !paused) element.play().catch(() => {});
    else element.pause();
  }, [visible, paused, source]);

  return (
    <>
      <div ref={host} className="film" aria-hidden="true" style={{ "--focus": `${focus}%` } as React.CSSProperties}>
        <Image
          src={poster}
          alt=""
          fill
          sizes="100vw"
          placeholder="blur"
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
        />
        {source && (
          <video
            ref={video}
            src={source}
            muted
            loop
            playsInline
            data-started={started}
            onPlaying={() => setStarted(true)}
          />
        )}
      </div>
      {!still && (
        <button
          type="button"
          className="film-toggle"
          onClick={togglePaused}
          aria-label={paused ? labels.playMotion : labels.pauseMotion}
        >
          <svg viewBox="0 0 12 12" width="12" height="12" fill="currentColor" aria-hidden="true">
            {paused ? <path d="M2 0v12l10-6z" /> : <path d="M1 0h3.5v12H1zM7.5 0H11v12H7.5z" />}
          </svg>
        </button>
      )}
    </>
  );
}
