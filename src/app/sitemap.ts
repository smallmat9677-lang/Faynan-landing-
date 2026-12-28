import type { MetadataRoute } from "next";
import { LOCALES } from "@/content";
import { site } from "@/content/site";
import { SERVICES } from "@/lib/services";

const PATHS = [
  "",
  "/services",
  ...SERVICES.map((service) => `/services/${service}`),
  "/ways-to-work",
  "/method",
  "/work/fleetoo",
  "/about",
  "/engine-check",
  "/contact",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.flatMap((path) =>
    LOCALES.map((lang) => ({
      url: `${site.url}/${lang}${path}`,
      alternates: {
        languages: { en: `${site.url}/en${path}`, ar: `${site.url}/ar${path}` },
      },
    })),
  );
}
