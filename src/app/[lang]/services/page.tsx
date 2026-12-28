import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/Arrow";
import { Closing } from "@/components/Closing";
import { Keyed } from "@/components/Keyed";
import { Mixed } from "@/components/Mixed";
import { ServiceTiles } from "@/components/ServiceTiles";
import { getDictionary, isLocale } from "@/content";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">): Promise<Metadata> {
  return pageMetadata((await params).lang, "/services", "services");
}

export default async function Services({ params }: PageProps<"/[lang]/services">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
      <section className="page-top wrap">
        <h1 className="display">
          <Mixed text={t.offers.title} />
        </h1>
        <p className="lead">
          <Keyed text={t.offers.intro} />
        </p>
        <Link className="text-link" href={`/${lang}/ways-to-work`}>
          {t.nav.ways}
          <Arrow />
        </Link>
      </section>
      <section className="services wrap">
        <h2 className="hidden-text">{t.nav.services}</h2>
        <ServiceTiles lang={lang} t={t} />
      </section>
      <Closing lang={lang} t={t} />
    </>
  );
}
