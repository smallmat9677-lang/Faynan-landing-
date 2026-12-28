import type { Metadata } from "next";
import { getDictionary, isLocale, type Dictionary } from "@/content";

type PageKey = keyof Dictionary["meta"]["pages"];

/** Title, description, canonical and language alternates for a page at `path` (without the locale). */
export function pageMetadata(lang: string, path: string, key?: PageKey): Metadata {
  if (!isLocale(lang)) return {};
  const { meta } = getDictionary(lang);
  const page = key ? meta.pages[key] : null;
  const description = page?.description ?? meta.description;
  const title = page ? page.title : { absolute: meta.title };
  return {
    title,
    description,
    alternates: {
      canonical: `/${lang}${path}`,
      languages: { en: `/en${path}`, ar: `/ar${path}`, "x-default": `/en${path}` },
    },
    openGraph: {
      type: "website",
      siteName: "Faynan",
      title: page?.title ?? meta.title,
      description,
      url: `/${lang}${path}`,
      locale: lang === "ar" ? "ar_SA" : "en_US",
      images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image" },
  };
}
