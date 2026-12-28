import fleetooPortrait from "@/assets/masks/fleetoo-portrait.png";
import fleetooWide from "@/assets/masks/fleetoo-wide.png";
import heroPortrait from "@/assets/masks/hero-portrait.png";
import heroWide from "@/assets/masks/hero-wide.png";
import irtiqa from "@/assets/masks/irtiqa.png";
import type { Life } from "./LivingArt";

/** How each piece of artwork moves. Larger numbers move further. */
export const LIVES: Record<
  "hero" | "fleetoo" | "irtiqa" | "dunes" | "bloom" | "grass",
  { wide: Life; narrow?: Life }
> = {
  hero: {
    wide: { mask: heroWide.src, pivot: [0.78, 0.665], sway: 0.075, sand: 1, dots: 130 },
    narrow: { mask: heroPortrait.src, pivot: [0.655, 0.705], sway: 0.075, sand: 1, dots: 70 },
  },
  fleetoo: {
    wide: { mask: fleetooWide.src, pivot: [0.62, 0.85], sway: 0.055 },
    narrow: { mask: fleetooPortrait.src, pivot: [0.45, 0.85], sway: 0.055 },
  },
  irtiqa: { wide: { mask: irtiqa.src, flow: 0.11 } },
  dunes: { wide: { flow: 0.09 } },
  bloom: { wide: { flow: 0.2 } },
  grass: { wide: { flow: 0.26 } },
};
