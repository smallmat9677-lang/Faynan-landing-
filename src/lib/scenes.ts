import { GROWTH, TULIP_HEIGHT, TULIP_WIDTH } from "@/lib/tulip";

/**
 * Pictures made of dots, drawn by DotScene.tsx. A scene says where every dot wants to
 * be in each of its states; the dots then travel there by themselves, so changing the
 * state turns one picture into the other. They illustrate an argument, not measured data.
 */
export type View = {
  width: number;
  height: number;
  /** Seconds since the scene began, and since this state was chosen. */
  time: number;
  since: number;
  state: number;
  /** Right-to-left layouts mirror the picture; the logo's tulip has to stay as it is. */
  mirrored: boolean;
};
/** x, y, radius, tone from quiet (0) to accent (1), opacity. */
export type Spot = [x: number, y: number, radius: number, tone: number, alpha: number];

export type Scene = {
  dots: number;
  square?: boolean;
  place: (i: number, view: View) => Spot;
  /** Where the names under the picture stand in each state, in percent from the start. */
  at: number[][];
  /** The faint outline of the flower that is still missing. */
  ghost?: (view: View) => Flower | null;
};
type Flower = { left: number; top: number; unit: number };

const TAU = Math.PI * 2;
const PETALS = GROWTH.length;
/** The tulip's dots above this line are petals, below it stem and leaves. */
const STEM_LINE = 60;

const clamp = (n: number) => Math.min(1, Math.max(0, n));
/** The same "random" number for the same dot every time, 0 to 1. */
const chance = (i: number, salt = 0) => {
  const n = Math.sin(i * 127.1 + salt * 311.7 + 7.3) * 43758.5453;
  return n - Math.floor(n);
};
const wrap = (n: number, size: number) => ((n % size) + size) % size;
/** An even spread over a disc. */
const disc = (i: number, of: number, radius: number): [number, number] => {
  const r = Math.sqrt((i + 0.5) / of) * radius;
  return [Math.cos(i * 2.39996) * r, Math.sin(i * 2.39996) * r];
};
const small = ({ width, height }: View) => Math.max(1.6, Math.min(width, height * 1.6) * 0.0048);

const flowerAt = ({ width, height }: View, x = 0.5, share = 0.84): Flower => {
  const size = Math.min(height * share, width * 0.8);
  const unit = size / TULIP_HEIGHT;
  return { unit, left: width * x - (TULIP_WIDTH * unit) / 2, top: height * 0.47 - size / 2 };
};
/** Where dot i of the tulip sits, swaying a little more the higher it is. */
const petal = (i: number, flower: Flower, view: View): [number, number, number] => {
  const [x, y, r] = GROWTH[i % PETALS];
  const across = view.mirrored ? TULIP_WIDTH - x : x;
  const sway = Math.sin(view.time * 0.8 + y * 0.02) * (1 - y / TULIP_HEIGHT) * 2.2;
  return [flower.left + (across + sway) * flower.unit, flower.top + y * flower.unit, Math.max(0.8, r * flower.unit)];
};

/** Three versions of the company, or one. */
const brand: Scene = {
  dots: PETALS,
  at: [[20, 50, 80], [50]],
  place(i, view) {
    const { width, height, time } = view;
    if (view.state === 1) {
      const [x, y, r] = petal(i, flowerAt(view), view);
      return [x, y, r, 1, 1];
    }
    const group = i % 3;
    const k = Math.floor(i / 3);
    const of = Math.ceil(PETALS / 3);
    const reach = Math.min(width * 0.125, height * 0.27);
    const drift = time * (0.5 + group * 0.23) + group * 2;
    let dx: number;
    let dy: number;
    if (group === 0) {
      const side = Math.ceil(Math.sqrt(of));
      dx = ((k % side) / (side - 1) - 0.5) * 1.7 * reach;
      dy = (Math.floor(k / side) / (side - 1) - 0.5) * 1.7 * reach;
    } else if (group === 1) {
      const turn = (k / of) * TAU * 3 + time * 0.25;
      const ring = reach * (0.45 + 0.25 * (k % 3));
      dx = Math.cos(turn) * ring;
      dy = Math.sin(turn) * ring;
    } else {
      const [x, y] = disc(k, of, reach);
      dx = x * (0.7 + 0.5 * chance(i));
      dy = y * (0.7 + 0.5 * chance(i, 2)) + dx * 0.35;
    }
    return [
      width * (0.2 + group * 0.3) + dx + Math.sin(drift) * reach * 0.12,
      height * 0.46 + dy + Math.cos(drift * 1.3) * reach * 0.14,
      small(view),
      group * 0.5,
      // The last row of the grid would not be full.
      group === 0 && k >= 132 ? 0 : 0.9,
    ];
  },
};

/** Enquiries that gather in piles and fade, or move on from stage to stage. */
const infrastructure: Scene = {
  dots: 240,
  at: [
    [20, 50, 80],
    [14, 38, 62, 86],
  ],
  place(i, view) {
    const { width, height, time } = view;
    const n = infrastructure.dots;
    const floor = height * 0.8;
    const r = small(view) * 1.15;
    if (view.state === 0) {
      const life = wrap(time / 11 + chance(i, 5), 1);
      const pile = i % 3;
      const spread = Math.min(width * 0.13, height * 0.36);
      const across = (chance(i, 1) + chance(i, 2) - 1) * spread;
      const rise = chance(i, 3) * height * 0.34 * (1 - Math.abs(across) / spread) ** 1.2;
      const falling = clamp(life / 0.16);
      const x = width * (0.2 + pile * 0.3) + across;
      const y = floor - rise;
      return [
        x,
        y * falling ** 2 - height * 0.05 * (1 - falling),
        r,
        clamp(1 - life * 1.7),
        clamp((1 - life) * 1.5) * clamp(life * 20),
      ];
    }
    // Dots enter in order. New rows push the older ones up their column, and the dots that
    // qualify move on to the next column.
    const clock = time * 9;
    const share = n / 4;
    const age = wrap(clock - i, n);
    const stage = Math.floor(age / share);
    const keep = 4 - stage;
    if (i % 4 >= keep) {
      const x = width * (0.14 + (stage - 1) * 0.24);
      return [x, floor + height * 0.06, r * 0.6, 0, 0];
    }
    const head = Math.floor(clock - stage * share);
    const me = head - Math.floor(age - stage * share + 1e-6);
    const count = (x: number) => Math.floor(x / 4) * keep + Math.min(wrap(x, 4), keep);
    const seat = count(me);
    const lanes = 5;
    const gap = Math.min((width * 0.17) / lanes, (height * 0.72) / (share / lanes));
    return [
      width * (0.14 + stage * 0.24) + (wrap(seat, lanes) - (lanes - 1) / 2) * gap,
      floor - (Math.floor(count(head) / lanes) - Math.floor(seat / lanes)) * gap,
      gap * 0.33,
      stage / 3,
      1,
    ];
  },
};

const MONTHS = 12;
const PAID = [6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6];
const PAID_UNTIL = 6;
const GROWING = [1, 1, 2, 2, 3, 4, 5, 6, 8, 9, 11, 13];
const cells = GROWING.flatMap((height, month) =>
  Array.from({ length: Math.max(height, PAID[month]) * 2 }, (_, k) => ({ month, row: Math.floor(k / 2), side: k % 2 })),
);
/** Twelve months: one stops with the budget, the other adds up. */
const demand: Scene = {
  dots: cells.length,
  at: [
    [10, 52, 91],
    [10, 91],
  ],
  place(i, view) {
    const { width, height, since, time } = view;
    const { month, row, side } = cells[i];
    const floor = height * 0.84;
    const column = (width * 0.88) / MONTHS;
    const gap = Math.min((height * 0.78) / 13, column * 0.46);
    const x = width * 0.06 + column * (month + 0.5) + (side - 0.5) * gap;
    const y = floor - row * gap + Math.sin(time * 1.4 + month * 0.6) * gap * 0.12;
    const r = gap * 0.36;
    const shown = since * 2.2 - month - row * 0.12;
    const below: Spot = [x, floor + gap, r, 0, 0];
    if (view.state === 1) return row < GROWING[month] && shown > 0 ? [x, y, r, 0.25 + (month / 11) * 0.75, 1] : below;
    if (row >= PAID[month]) return below;
    if (shown < 0) return below;
    if (month < PAID_UNTIL) return [x, y, r, 1, 1];
    // The budget is gone: what it brought drops out of the picture, and the floor stays bare.
    const gone = clamp((shown - 0.5 - chance(i) * 0.8) / 1.2);
    return row === 0 && side === 0 && month < 9
      ? [x, floor, r * 0.8, 0, 0.45]
      : [x, y + (floor + gap - y) * gone ** 2, r, 1 - gone, (1 - gone) * 0.6];
  },
};

const PEOPLE = 45;
/** Every deal waits for one person, or five people can each take one. */
const sales: Scene = {
  dots: PEOPLE + 180,
  square: true,
  at: [
    [22, 58, 88],
    [12, 50, 87],
  ],
  place(i, view) {
    const { width, height, time } = view;
    const middle = height * 0.46;
    const r = small(view) * 1.1;
    const alone = view.state === 0;
    if (i < PEOPLE) {
      if (alone) {
        const side = 6;
        const gap = r * 2.7;
        const beat = 1 + Math.sin(time * 4.8) * 0.04;
        return [
          width * 0.58 + ((i % side) - 2.5) * gap * beat,
          middle + (Math.floor(i / side) - 2.5) * gap * beat,
          r * 1.15,
          1,
          i < side * side ? 1 : 0,
        ];
      }
      const person = i % 5;
      const k = Math.floor(i / 5);
      const gap = r * 2.7;
      return [
        width * 0.5 + ((k % 3) - 1) * gap,
        height * (0.14 + person * 0.16) + (Math.floor(k / 3) - 1) * gap,
        r * 1.15,
        1,
        1,
      ];
    }
    const deal = i - PEOPLE;
    const deals = 180;
    if (alone) {
      const place = wrap(deal - time * 0.9, deals);
      if (place > deals - 9) {
        const k = deals - place;
        return [width * (0.68 + k * 0.032), middle, r, 1, clamp((9 - k) / 3)];
      }
      // A crowd in arcs on the near side of the founder.
      let ring = 0;
      let seat = place;
      while (seat >= 7 + ring * 3) {
        seat -= 7 + ring * 3;
        ring += 1;
      }
      const seats = 7 + ring * 3;
      const angle = Math.PI * (0.62 + (0.76 * (seat + 0.5)) / seats);
      const reach = r * (14 + ring * 4.6);
      const x = width * 0.58 + Math.cos(angle) * reach * 1.15;
      const shiver = Math.sin(time * 3 + i * 1.7) * r * 0.35;
      return [
        x + shiver,
        middle + Math.sin(angle) * reach,
        r,
        0,
        x < width * 0.02 ? 0 : clamp((deals - 9 - place) / 60) * 0.8,
      ];
    }
    const age = wrap(time * 9 - deal, deals);
    const travelling = 100;
    if (age < travelling) {
      const part = age / travelling;
      const lane = deal % 5;
      const pinch = 1 - Math.exp(-(((part * 0.72 - 0.48) / 0.09) ** 2));
      return [
        width * (0.02 + part * 0.72),
        height * (0.14 + lane * 0.16) + (chance(i) - 0.5) * height * 0.09 * pinch,
        r,
        clamp((part - 0.6) * 5),
        clamp(part * 12),
      ];
    }
    const head = Math.floor(time * 9 - travelling);
    const seat = head - Math.floor(age - travelling + 1e-6);
    const lanes = 8;
    const gap = Math.min((width * 0.19) / lanes, (height * 0.7) / 11);
    const row = Math.floor(head / lanes) - Math.floor(seat / lanes);
    return [width * 0.785 + wrap(seat, lanes) * gap, height * 0.8 - row * gap, gap * 0.34, 1, clamp((deals - age) / 6)];
  },
};

/** Existence, consideration, demand: known, shortlisted, chosen. */
const method: Scene = {
  dots: PETALS,
  at: [[50], [22, 50, 78], [50]],
  place(i, view) {
    const { width, height, time, since } = view;
    const middle = height * 0.46;
    if (view.state === 2) {
      const [x, y, r] = petal(i, flowerAt(view), view);
      return [x, y, r, 1, 1];
    }
    if (view.state === 1) {
      const group = i % 7 < 2 ? 0 : i % 7 < 5 ? 1 : 2;
      const reach = Math.min(width * 0.12, height * 0.3) * (group === 1 ? 1.25 : 0.8);
      const [dx, dy] = disc(Math.floor(i / 7) * 3 + (i % 3), 174, reach);
      const turn = time * 0.12 * (group === 1 ? 1 : -1);
      return [
        width * (0.22 + group * 0.28) + dx * Math.cos(turn) - dy * Math.sin(turn),
        middle + dx * Math.sin(turn) + dy * Math.cos(turn),
        small(view) * (group === 1 ? 1.25 : 0.85),
        group === 1 ? 1 : 0,
        group === 1 ? 1 : 0.9,
      ];
    }
    // A market that has not heard of you, and the news travelling through it.
    if (i < 24) {
      const [dx, dy] = disc(i, 24, Math.min(width, height) * 0.055);
      return [width / 2 + dx, middle + dy, small(view) * 1.2, 1, 1];
    }
    const across = Math.max(12, Math.round(Math.sqrt((PETALS * width) / height)));
    const rows = Math.ceil(PETALS / across);
    const x = width * (0.04 + (0.92 * ((i % across) + 0.5 + (chance(i) - 0.5) * 0.7)) / across);
    const y = height * (0.03 + (0.86 * (Math.floor(i / across) + 0.5 + (chance(i, 1) - 0.5) * 0.7)) / rows);
    const far = Math.hypot(x - width / 2, y - middle) / Math.min(width * 0.5, height * 1.1);
    const heard = clamp((since * 0.22 - far) * 7);
    const wave = Math.exp(-(((wrap(time * 0.22, 1.25) - far) / 0.09) ** 2));
    const near = Math.hypot(x - width / 2, y - middle) < Math.min(width, height) * 0.09;
    return [
      x,
      y,
      small(view) * (0.85 + wave * 0.9),
      Math.max(wave, heard * clamp(1.15 - far)),
      near ? 0 : 0.35 + 0.65 * Math.max(wave, heard * 0.7),
    ];
  },
};

const STEPS = 6;
const TREAD = 5;
const RISE = 2;
const blocks = Array.from({ length: STEPS }, (_, step) =>
  Array.from({ length: TREAD * RISE * (step + 1) }, (_, k) => ({
    step,
    column: k % TREAD,
    row: Math.floor(k / TREAD),
  })),
).flat();
/** Build lays the steps. Activate keeps people walking up them. */
const ways: Scene = {
  dots: blocks.length + 54,
  square: true,
  at: [[50], [23, 75]],
  place(i, view) {
    const { width, height, time, since } = view;
    const cell = Math.min((width * 0.9) / (STEPS * TREAD), (height * 0.72) / (STEPS * RISE));
    const left = (width - cell * STEPS * TREAD) / 2;
    const floor = height * 0.86;
    const active = view.state === 1;
    if (i < blocks.length) {
      const { step, column, row } = blocks[i];
      const x = left + (step * TREAD + column + 0.5) * cell;
      const laid = active || since * 26 - (step * 16 + row * 6 + column) > 0;
      return [
        x,
        laid ? floor - row * cell : -cell * (2 + row),
        cell * 0.4,
        active ? 0.05 + step * 0.04 : 0.35 + step * 0.13,
        laid ? 1 : 0,
      ];
    }
    const k = i - blocks.length;
    if (!active) return [left, floor - cell * 8, cell * 0.3, 1, 0];
    const part = wrap(time / 9 + k / 54, 1) * (STEPS + 0.6) - 0.3;
    const step = Math.min(STEPS - 1, Math.max(0, Math.floor(part)));
    const along = part - step;
    const stand = Math.max(0, step) * RISE + (part < 0 ? 0 : RISE);
    const hop = Math.abs(Math.sin(part * Math.PI * TREAD)) * cell * 0.7;
    const rise = step < STEPS - 1 ? clamp((along - 0.86) / 0.14) * RISE * cell : 0;
    return [
      left + part * TREAD * cell,
      floor - stand * cell - rise - hop - (k % 3) * cell * 0.75,
      cell * 0.32,
      1,
      clamp((part + 0.3) * 4) * clamp((STEPS + 0.3 - part) * 3),
    ];
  },
};

/** What each usual option gives: loose pieces, petals without a stem, a stem without petals, or the whole flower. */
const choice: Scene = {
  dots: PETALS,
  at: [[], [], [], []],
  ghost: (view) => flowerAt(view, 0.5, 0.92),
  place(i, view) {
    const { width, height, time } = view;
    const flower = flowerAt(view, 0.5, 0.92);
    const [x, y, r] = petal(i, flower, view);
    const isPetal = GROWTH[i][1] < STEM_LINE;
    if (view.state === 3) return [x, y, r, 1, 1];
    if (view.state === 0) {
      const group = i % 6;
      const angle = (group / 6) * TAU + 0.5;
      const reach = Math.min(height * 0.11, width * 0.09);
      const [dx, dy] = disc(Math.floor(i / 6), 68, reach);
      return [
        width / 2 + Math.cos(angle) * width * 0.34 + dx + Math.sin(time * 0.7 + group * 2) * reach * 0.3,
        height * 0.47 + Math.sin(angle) * height * 0.31 + dy + Math.cos(time * 0.6 + group) * reach * 0.3,
        small(view),
        group / 5,
        0.9,
      ];
    }
    if (view.state === 1) {
      if (!isPetal) return [x, height * 1.05, r, 0, 0];
      // Nothing holds the petals, so they keep coming loose.
      const life = wrap(time / 7 + chance(i, 4), 1);
      const loose = clamp((life - 0.45) / 0.55);
      return [
        x + Math.sin(life * 9 + i) * loose * 26 + loose * (chance(i, 6) - 0.5) * width * 0.4,
        y + loose ** 2 * (height * 1.02 - y),
        r,
        1 - loose * 0.8,
        clamp((1 - loose) * 1.6) * clamp(life * 8),
      ];
    }
    if (isPetal) return [flower.left + (TULIP_WIDTH / 2) * flower.unit, flower.top + STEM_LINE * flower.unit, r, 1, 0];
    return [x, y, r, 1, 1];
  },
};

export const SCENES = { brand, infrastructure, demand, sales, method, ways, choice };
export type SceneKey = keyof typeof SCENES;
