/** The colours a page opens in: a class from globals.css, and the quiet and accent colour of dots on it. */
export type World = { name: string; dots: readonly [string, string] };

const HOME: World = { name: "world-home", dots: ["#ffffff", "#f4602a"] };
const WORLDS: Record<string, World> = {
  "/services/brand": { name: "world-brand", dots: ["#8f9df5", "#ffc9d3"] },
  "/services/infrastructure": { name: "world-infrastructure", dots: ["#ffffff", "#232f9e"] },
  "/services/demand": { name: "world-demand", dots: ["#ffffff", "#6a1f9c"] },
  "/services/sales": { name: "world-sales", dots: ["#ffffff", "#c8371b"] },
  "/method": { name: "world-method", dots: ["#ffffff", "#e2431f"] },
  "/ways-to-work": { name: "world-ways", dots: ["#ffffff", "#6a3fc4"] },
  "/work/fleetoo": { name: "world-night", dots: ["#3a4fb5", "#7fe6f2"] },
  "/about": { name: "world-plum", dots: ["#7d3f86", "#ffb163"] },
};

/** The world of an address such as /en/method. */
export const worldOf = (pathname: string) => WORLDS[pathname.replace(/^\/(en|ar)(?=\/|$)/, "")] ?? HOME;
