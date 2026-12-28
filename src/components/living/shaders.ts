/** Draws the artwork, bending it where the mask allows: red sways, green is sand, blue flows. */
export const ART_VERTEX = `
attribute vec2 corner;
varying vec2 screen;
void main() {
  screen = vec2(corner.x, 1.0 - corner.y);
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`;

export const ART_FRAGMENT = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 screen;
uniform sampler2D art;
uniform sampler2D mask;
uniform vec2 coverScale;
uniform vec2 coverOffset;
uniform float aspect;
uniform vec2 pivot;
uniform float time;
uniform float strength;
uniform vec2 pointer;
uniform float sway;
uniform float flow;
uniform float sand;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 345.45));
  p += dot(p, p + 34.345);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y);
}
float layered(vec2 p) {
  return noise(p) * 0.6 + noise(p * 2.1 + 7.3) * 0.4;
}

void main() {
  vec2 uv = screen * coverScale + coverOffset;
  vec3 m = texture2D(mask, uv).rgb;

  // The flower leans on its stem, and its petals open and close.
  vec2 p = vec2((uv.x - pivot.x) * aspect, uv.y - pivot.y);
  float lean = 0.6 * sin(time * 0.62) + 0.4 * sin(time * 1.03 + 1.3) + pointer.x * 0.7;
  float angle = -lean * sway * strength;
  vec2 q = vec2(cos(angle) * p.x - sin(angle) * p.y, sin(angle) * p.x + cos(angle) * p.y);
  float open = sway * strength * (sin(time * 0.48 + 0.8) + pointer.y * 0.5);
  q.x *= 1.0 - open * 1.3 * smoothstep(0.0, 0.35, -p.y);
  q.y *= 1.0 + open * 0.6;
  q += sway * strength * 0.3 * (vec2(noise(p * 6.0 + time * 0.55), noise(p * 6.0 - time * 0.5 + 9.0)) - 0.5);
  vec2 shift = (q - p) * m.r / vec2(aspect, 1.0);

  // Slow, wide currents for artwork without an outline to protect. They die out at the edges.
  vec2 edge = smoothstep(vec2(0.0), vec2(0.12), uv) * smoothstep(vec2(0.0), vec2(0.12), 1.0 - uv);
  vec2 current = vec2(
    layered(vec2(uv.x * aspect, uv.y) * 2.1 + vec2(time * 0.12, time * 0.05)),
    layered(vec2(uv.x * aspect, uv.y) * 2.1 + vec2(4.7 - time * 0.07, 2.9 + time * 0.1))) - 0.5;
  shift += current * flow * strength * m.b * edge.x * edge.y;

  // Past the edge of the artwork, mirror it instead of smearing its last pixels.
  vec2 at = 1.0 - abs(1.0 - abs(uv + shift));
  vec3 colour = texture2D(art, at).rgb;

  if (sand > 0.0) {
    // Ripples run over the dunes, and the wind lifts sand off the ridge.
    vec2 along = vec2(uv.x * aspect, uv.y + sin(uv.x * 4.0) * 0.05);
    float ripple = noise(vec2(along.x * 5.0 + time * 0.55, along.y * 46.0 + noise(along * 4.0) * 5.0));
    colour += m.g * sand * strength * 0.13 * (ripple - 0.5);

    float lee = 0.0;
    lee += texture2D(mask, uv + vec2(0.010, 0.016)).g;
    lee += texture2D(mask, uv + vec2(0.024, 0.032)).g * 0.7;
    lee += texture2D(mask, uv + vec2(0.044, 0.050)).g * 0.45;
    float gust = smoothstep(0.35, 0.85, noise(vec2(uv.x * aspect * 2.2 + time * 0.35, time * 0.16)));
    float wisp = layered(vec2(along.x * 7.0 + time * 1.3, along.y * 34.0));
    float plume = lee * (1.0 - m.g) * (1.0 - m.r) * wisp * wisp * (0.35 + gust);
    colour = mix(colour, vec3(0.88, 0.77, 0.84), clamp(plume * sand * strength * 0.6, 0.0, 0.5));

    // Light drifting across the sky.
    colour += strength * 0.05 * (layered(vec2(uv.x * aspect * 1.3 + time * 0.07, uv.y * 1.8)) - 0.5) * (1.0 - m.r);
  }

  colour += (hash(gl_FragCoord.xy + fract(time)) - 0.5) / 255.0;
  gl_FragColor = vec4(colour, 1.0);
}`;

/** The logo's orange dots, leaving the flower and riding the wind over the dunes. */
export const DOT_VERTEX = `
attribute vec4 seed;
uniform vec2 coverScale;
uniform vec2 coverOffset;
uniform float aspect;
uniform vec2 pivot;
uniform float time;
uniform float strength;
uniform vec2 pointer;
uniform float scale;
varying float alpha;
void main() {
  float life = fract(seed.x + time * (0.045 + seed.y * 0.05));
  vec2 start = vec2((seed.z - 0.55) * 0.75, -0.08 - seed.w * 0.30);
  vec2 travel = vec2(-1.15 - seed.y * 0.5, 0.16 + seed.z * 0.24) * life;
  travel.y += sin(life * 9.0 + seed.x * 40.0) * 0.035 * (0.4 + seed.w);
  vec2 at = start + travel;
  at += pointer * vec2(0.03, 0.02) * (0.3 + seed.w);
  vec2 uv = vec2(pivot.x + at.x / aspect, pivot.y + at.y);
  vec2 screen = (uv - coverOffset) / coverScale;
  gl_Position = vec4(screen.x * 2.0 - 1.0, 1.0 - screen.y * 2.0, 0.0, 1.0);
  gl_PointSize = scale * (2.6 + 5.4 * seed.y * seed.y);
  alpha = smoothstep(0.0, 0.12, life) * (1.0 - smoothstep(0.55, 1.0, life)) * strength * (0.45 + 0.5 * seed.w);
}`;

export const DOT_FRAGMENT = `
precision mediump float;
varying float alpha;
void main() {
  float edge = 1.0 - smoothstep(0.36, 0.5, length(gl_PointCoord - 0.5));
  gl_FragColor = vec4(1.0, 0.478, 0.251, edge * alpha);
}`;
