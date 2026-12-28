import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import fleetooLogo from "@/assets/brand/fleetoo-white.svg";
import flowerPortrait from "@/assets/img/fleetoo-portrait.webp";
import phone from "@/assets/img/fleetoo-phone.webp";
import flowerWide from "@/assets/img/fleetoo-wide.webp";
import dusk from "@/assets/img/quote.webp";
import { Closing } from "@/components/Closing";
import { Mixed } from "@/components/Mixed";
import { Scene } from "@/components/Scene";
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
      <section className="case-top">
        <div className="wrap split">
          <h1 className="giant">
            <span>{t.title}</span>
          </h1>
          <p className="lead">{t.intro}</p>
        </div>
        <div className="case-art">
          <Scene src={phone} eager />
          <Image src={fleetooLogo} alt="" unoptimized />
        </div>
      </section>

      <section className="situation wrap">
        <h2 className="display" data-reveal>
          <Mixed text={t.situationTitle} />
        </h2>
        <div className="prose" data-reveal>
          {t.situation.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <ul>
            {t.gaps.map((gap) => (
              <li key={gap}>{gap}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="built wrap">
        <h2 className="display" data-reveal>
          <Mixed text={t.builtTitle} />
        </h2>
        <ol data-reveal>
          {t.built.map((part) => (
            <li key={part.name}>
              <h3 className="heading">{part.name}</h3>
              <p>{part.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="results">
        <Scene src={flowerWide} portrait={flowerPortrait} life="fleetoo" />
        <div className="wrap">
          <h2 className="display" data-reveal>
            <Mixed text={t.resultsTitle} />
          </h2>
          <p className="lead">{t.resultsBody}</p>
          <Stats stats={t.stats} />
        </div>
      </section>

      <section className="worked">
        <Scene src={dusk} />
        <div className="wrap">
          <figure data-progress>
            <blockquote className="display">
              <Mixed text={`{${t.quote}}`} />
            </blockquote>
            <figcaption>{t.quoteBy}</figcaption>
          </figure>
          <div className="split">
            <h2 className="display" data-reveal>
              <Mixed text={t.whyTitle} />
            </h2>
            <div className="prose" data-reveal>
              {t.why.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Closing lang={lang} t={dictionary} />
    </>
  );
}
