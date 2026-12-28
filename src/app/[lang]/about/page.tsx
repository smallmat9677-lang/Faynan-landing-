import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import ripples from "@/assets/films/ripples.webp";
import { Clients } from "@/components/Clients";
import { Closing } from "@/components/Closing";
import { Mixed } from "@/components/Mixed";
import { getDictionary, isLocale } from "@/content";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  return pageMetadata((await params).lang, "/about", "about");
}

export default async function About({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dictionary = getDictionary(lang);
  const t = dictionary.about;

  return (
    <>
      <section className="about-top page-top">
        <div className="film" aria-hidden="true">
          <Image src={ripples} alt="" fill sizes="100vw" placeholder="blur" loading="eager" fetchPriority="high" />
        </div>
        <div className="wrap">
          <h1 className="display">
            <Mixed text={t.title} />
          </h1>
          <p className="lead">{t.intro}</p>
        </div>
      </section>

      <Clients title={dictionary.home.clients} />

      <section className="sectors wrap">
        <h2 className="display" data-reveal>
          <Mixed text={t.sectorsTitle} />
        </h2>
        <ul data-reveal>
          {t.sectors.map((sector) => (
            <li key={sector.name}>
              <h3 className="heading">{sector.name}</h3>
              <p>{sector.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="fit">
        <div className="wrap">
          <div className="fit-yes" data-reveal>
            <h2 className="heading">
              <Mixed text={t.fitTitle} />
            </h2>
            <ul>
              {t.fit.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="fit-no" data-reveal>
            <h2 className="heading">
              <Mixed text={t.notTitle} />
            </h2>
            <ul>
              {t.not.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="principles wrap">
        <h2 className="display" data-reveal>
          <Mixed text={t.principlesTitle} />
        </h2>
        <ul>
          {t.principles.map((item) => (
            <li key={item.name} data-reveal>
              <h3 className="heading">{item.name}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <Closing lang={lang} t={dictionary} />
    </>
  );
}
