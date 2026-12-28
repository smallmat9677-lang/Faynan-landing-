import type { Dictionary, Locale } from "@/content";

export type ServiceKey = keyof Dictionary["offers"]["items"];

/** In the order the engine is built. The key is also the page's address. */
export const SERVICES = ["brand", "infrastructure", "demand", "sales"] as const satisfies readonly ServiceKey[];

export const isService = (value: string): value is ServiceKey => (SERVICES as readonly string[]).includes(value);
export const serviceHref = (lang: Locale, service: string) => `/${lang}/services/${service}`;
