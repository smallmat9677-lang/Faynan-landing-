import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/content";
import { pageMetadata } from "@/lib/metadata";
import { Check } from "./Check";

export async function generateMetadata({ params }: PageProps<"/[lang]/engine-check">): Promise<Metadata> {
  return pageMetadata((await params).lang, "/engine-check", "check");
}

export default async function EngineCheck({ params }: PageProps<"/[lang]/engine-check">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <Check lang={lang} t={getDictionary(lang).check} />;
}
