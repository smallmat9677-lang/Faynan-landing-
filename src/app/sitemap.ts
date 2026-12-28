import type { MetadataRoute } from "next";
import { LOCALES } from "@/content";
import { site } from "@/content/site";

const PATHS = ["", "/services", "/method", "/work/fleetoo", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.flatMap((path) =>
    LOCALES.map((lang) => ({
      url: `${site.url}/${lang}${path}`,
      alternates: { languages: { en: `${site.url}/en${path}`, ar: `${site.url}/ar${path}` } },
    })),
  );
}
