"use client";

import { useEffect, useRef } from "react";
import { isPaused, onMotionChange, prefersStill } from "@/lib/motion";
import { ART_FRAGMENT, ART_VERTEX, DOT_FRAGMENT, DOT_VERTEX } from "./shaders";

export type Life = {
  /** Address of an image whose red, green and blue say what sways, is sand, and flows. All flows without one. */
  mask?: string;
  /** Foot of the flower's stem, as fractions of the artwork from its top left. */
  pivot?: [number, number];
  sway?: number;
  flow?: number;
  sand?: number;
  /** How many orange dots drift off the flower. */
  dots?: number;
};

const MAX_WIDTH = 1920;

function program(gl: WebGLRenderingContext, vertex: string, fragment: string) {
  const result = gl.createProgram()!;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(result, shader);
  }
  gl.linkProgram(result);
  if (!gl.getProgramParameter(result, gl.LINK_STATUS)) throw new Error("Shader did not link");
  const names = new Map<string, WebGLUniformLocation | null>();
  return {
    use: () => gl.useProgram(result),
    attribute: (name: string) => gl.getAttribLocation(result, name),
    uniform: (name: string) => {
      if (!names.has(name)) names.set(name, gl.getUniformLocation(result, name));
      return names.get(name)!;
    },
  };
}

function texture(gl: WebGLRenderingContext, unit: number, source: TexImageSource | null) {
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
  for (const size of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, size, gl.LINEAR);
  if (source) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, source);
  else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 255]));
}

async function load(source: string) {
  const image = new Image();
  image.src = source;
  await image.decode();
  return image;
}

/** Starts drawing `image` into `canvas`. Returns what stops it and frees the graphics memory. */
function animate(canvas: HTMLCanvasElement, image: HTMLImageElement, mask: HTMLImageElement | null, life: Life) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
  if (!gl) return null;

  const art = program(gl, ART_VERTEX, ART_FRAGMENT);
  const dots = life.dots ? program(gl, DOT_VERTEX, DOT_FRAGMENT) : null;
  texture(gl, 0, image);
  texture(gl, 1, mask);

  const corners = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, corners);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  const seeds = gl.createBuffer();
  if (life.dots) {
    gl.bindBuffer(gl.ARRAY_BUFFER, seeds);
    gl.bufferData(gl.ARRAY_BUFFER, Float32Array.from({ length: life.dots * 4 }, Math.random), gl.STATIC_DRAW);
  }
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

  const aspect = image.naturalWidth / image.naturalHeight;
  const pivot = life.pivot ?? [0.5, 0.5];
  const cover = { scaleX: 1, scaleY: 1, x: 0, y: 0 };
  const pointer = { x: 0, y: 0, toX: 0, toY: 0 };
  let frame = 0;
  let last = 0;
  let time = 0;
  let strength = 0;
  let visible = true;
  let pixelScale = 1;
  let quality = 1;
  const pace = { frames: 0, time: 0 };

  const render = () => {
    for (const each of [art, dots]) {
      if (!each) continue;
      each.use();
      gl.uniform2f(each.uniform("coverScale"), cover.scaleX, cover.scaleY);
      gl.uniform2f(each.uniform("coverOffset"), cover.x, cover.y);
      gl.uniform1f(each.uniform("aspect"), aspect);
      gl.uniform2f(each.uniform("pivot"), pivot[0], pivot[1]);
      gl.uniform1f(each.uniform("time"), time);
      gl.uniform1f(each.uniform("strength"), strength * strength * (3 - 2 * strength));
      gl.uniform2f(each.uniform("pointer"), pointer.x, pointer.y);
      const place = each.attribute(each === art ? "corner" : "seed");
      gl.bindBuffer(gl.ARRAY_BUFFER, each === art ? corners : seeds);
      gl.enableVertexAttribArray(place);
      gl.vertexAttribPointer(place, each === art ? 2 : 4, gl.FLOAT, false, 0, 0);
      if (each === art) {
        gl.uniform1i(each.uniform("art"), 0);
        gl.uniform1i(each.uniform("mask"), 1);
        gl.uniform1f(each.uniform("sway"), life.sway ?? 0);
        gl.uniform1f(each.uniform("flow"), life.flow ?? 0);
        gl.uniform1f(each.uniform("sand"), life.sand ?? 0);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      } else {
        gl.uniform1f(each.uniform("scale"), pixelScale);
        gl.drawArrays(gl.POINTS, 0, life.dots ?? 0);
      }
    }
  };

  const tick = (now: number) => {
    const step = Math.min(0.05, last ? (now - last) / 1000 : 0);
    last = now;
    time += step;
    strength = Math.min(1, strength + step / 2); // eases out of the still picture
    pointer.x += (pointer.toX - pointer.x) * Math.min(1, step * 2.5);
    pointer.y += (pointer.toY - pointer.y) * Math.min(1, step * 2.5);
    render();
    // On a slow device, draw fewer pixels until it keeps up. The artwork is soft, so it hardly shows.
    pace.frames++;
    pace.time += step;
    if (pace.frames === 40) {
      if (pace.time / pace.frames > 0.028 && quality > 0.4) {
        quality *= 0.75;
        resize();
      }
      pace.frames = pace.time = 0;
    }
    frame = requestAnimationFrame(tick);
  };
  const update = () => {
    const run = visible && !isPaused() && !prefersStill();
    if (run && !frame) {
      last = 0;
      frame = requestAnimationFrame(tick);
    } else if (!run && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  };

  const resize = () => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    pixelScale = Math.min(window.devicePixelRatio || 1, 1.5, MAX_WIDTH / width) * quality;
    canvas.width = Math.round(width * pixelScale);
    canvas.height = Math.round(height * pixelScale);
    gl.viewport(0, 0, canvas.width, canvas.height);
    // The same crop as object-fit: cover with the image's object-position.
    const box = width / height;
    cover.scaleX = Math.min(1, box / aspect);
    cover.scaleY = Math.min(1, aspect / box);
    const [x, y] = getComputedStyle(image).objectPosition.split(" ").map((part) => parseFloat(part) / 100);
    cover.x = (1 - cover.scaleX) * x;
    cover.y = (1 - cover.scaleY) * y;
    render();
  };

  const onPointer = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    const flip = document.documentElement.dir === "rtl" ? -1 : 1;
    pointer.toX = ((event.clientX / window.innerWidth) * 2 - 1) * flip;
    pointer.toY = (event.clientY / window.innerHeight) * 2 - 1;
  };

  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  const sight = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  sight.observe(canvas);
  const forget = onMotionChange(update);
  window.addEventListener("pointermove", onPointer, { passive: true });
  resize();
  update();

  return () => {
    cancelAnimationFrame(frame);
    sizes.disconnect();
    sight.disconnect();
    forget();
    window.removeEventListener("pointermove", onPointer);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };
}

/**
 * Brings the still artwork beside it to life. The still stays underneath, and is
 * all there is without WebGL or when the visitor asks for less motion.
 */
export function LivingArt({ wide, narrow }: { wide: Life; narrow?: Life }) {
  const holder = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = holder.current;
    const scene = host?.parentElement;
    if (!host || !scene) return;

    const small = window.matchMedia("(max-width: 799px)");
    let stop: (() => void) | null = null;
    let near = false;
    let run = 0;

    const end = () => {
      run++;
      stop?.();
      stop = null;
      host.replaceChildren();
    };
    const start = async () => {
      end();
      if (!near || prefersStill()) return;
      const current = run;
      const life = (small.matches && narrow) || wide;
      const image = [...scene.querySelectorAll("img")].find((each) => getComputedStyle(each).display !== "none");
      if (!image) return;
      try {
        image.loading = "eager";
        const [mask] = await Promise.all([life.mask ? load(life.mask) : null, image.decode()]);
        if (current !== run) return;
        // A new canvas each time: a released one cannot draw again.
        const canvas = document.createElement("canvas");
        host.append(canvas);
        stop = animate(canvas, image, mask, life);
        if (!stop) end();
      } catch {
        if (current === run) end(); // the still picture remains
      }
    };

    // Only scenes close to the screen hold graphics memory.
    const sight = new IntersectionObserver(
      ([entry]) => {
        if (near === entry.isIntersecting) return;
        near = entry.isIntersecting;
        void start();
      },
      { rootMargin: "60% 0px" },
    );
    sight.observe(scene);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    small.addEventListener("change", start);
    still.addEventListener("change", start);
    return () => {
      sight.disconnect();
      small.removeEventListener("change", start);
      still.removeEventListener("change", start);
      end();
    };
  }, [wide, narrow]);

  return <div ref={holder} className="living" />;
}
