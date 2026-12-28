import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import fleetooLogo from "@/assets/brand/fleetoo-white.svg";
import { Closing } from "@/components/Closing";
import { Film } from "@/components/Film";
import { Keyed } from "@/components/Keyed";
import { Mixed } from "@/components/Mixed";
import { Stats } from "@/components/Stats";
import { getDictionary, isLocale } from "@/content";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/work/fleetoo">): Promise<Metadata> {
  return pageMetadata((await params).lang, "/work/fleetoo", "fleetoo");
}

export default async function Fleetoo({ params }: PageProps<"/[lang]/work/fleetoo">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dictionary = getDictionary(lang);
  const t = dictionary.fleetoo;

  return (
    <>
      <section className="results case-top">
        <Film name="moonlight" labels={dictionary.nav} focus={76} eager />
        <div className="wrap">
          <div className="results-copy">
            <Image src={fleetooLogo} alt={t.title} height={40} loading="eager" unoptimized />
            <h1 className="display">
              <Mixed text={dictionary.home.results.title} />
            </h1>
            <p className="lead">
              <Keyed text={t.intro} />
            </p>
          </div>
          <Stats stats={t.stats} />
          <p className="case-note">{t.resultsBody}</p>
        </div>
      </section>

      <section className="situation wrap">
        <h2 className="display" data-reveal>
          <Mixed text={t.situationTitle} />
        </h2>
        <div className="prose" data-reveal>
          {t.situation.map((paragraph) => (
            <p key={paragraph}>
              <Keyed text={paragraph} />
            </p>
          ))}
        </div>
        <ul data-reveal>
          {t.gaps.map((gap) => (
            <li key={gap}>{gap}</li>
          ))}
        </ul>
      </section>

      <section className="built">
        <div className="wrap">
          <h2 className="display" data-reveal>
            <Mixed text={t.builtTitle} />
          </h2>
          <ol>
            {t.built.map((part) => (
              <li key={part.name} data-reveal>
                <h3 className="heading">{part.name}</h3>
                <p>{part.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="worked">
        <div className="wrap">
          <figure data-reveal>
            <blockquote className="display serif">{t.quote}</blockquote>
            <figcaption>{t.quoteBy}</figcaption>
          </figure>
          <div className="worked-why">
            <h2 className="heading" data-reveal>
              <Mixed text={t.whyTitle} />
            </h2>
            <div className="prose" data-reveal>
              {t.why.map((paragraph) => (
                <p key={paragraph}>
                  <Keyed text={paragraph} />
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Closing lang={lang} t={dictionary} />
    </>
  );
}
