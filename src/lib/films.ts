import bloom from "@/assets/films/bloom.webp";
import cobalt from "@/assets/films/cobalt.webp";
import grass from "@/assets/films/grass.webp";
import lilac from "@/assets/films/lilac.webp";
import meadow from "@/assets/films/meadow.webp";
import moonlight from "@/assets/films/moonlight.webp";
import periwinkle from "@/assets/films/periwinkle.webp";
import plum from "@/assets/films/plum.webp";
import poppy from "@/assets/films/poppy.webp";
import silk from "@/assets/films/silk.webp";
import type { ServiceKey } from "./services";

/** The first frame of every film in public/films, by the film's file name. */
export const FILMS = {
  bloom,
  cobalt,
  grass,
  lilac,
  meadow,
  moonlight,
  periwinkle,
  plum,
  poppy,
  silk,
};
export type FilmName = keyof typeof FILMS;

/** Every service has its own colour world, as in the company profile. */
export const SERVICE_FILM: Record<ServiceKey, FilmName> = {
  brand: "cobalt",
  infrastructure: "periwinkle",
  demand: "lilac",
  sales: "poppy",
};

/** The quiet and the accent colour of a service's dots, on its own picture. */
export const SERVICE_DOTS: Record<ServiceKey, readonly [string, string]> = {
  brand: ["#c3ccff", "#ffc9d3"],
  infrastructure: ["#ffffff", "#232f9e"],
  demand: ["#ffffff", "#6a1f9c"],
  sales: ["#e9a58d", "#c8371b"],
};
