import { TULIP } from "@/assets/brand/tulip";

export const TULIP_WIDTH = 72;
export const TULIP_HEIGHT = 101;

/** The logo's dots in the order the flower grows, from the foot of the stem to the petals. */
export const GROWTH = [...TULIP].sort((a, b) => b[1] - a[1] || a[0] - b[0]);
