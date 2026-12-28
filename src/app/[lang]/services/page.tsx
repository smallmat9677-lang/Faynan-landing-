import type { Metadata } from "next";
import { notFound } from "next/navigation";
import grass from "@/assets/img/grass.webp";
import irtiqa from "@/assets/img/irtiqa.webp";
import mist from "@/assets/img/mist.webp";
import muntaha from "@/assets/img/muntaha.webp";
import nasha from "@/assets/img/nasha.webp";
import { Closing } from "@/components/Closing";
import { Mixed } from "@/components/Mixed";
import { Scene } from "@/components/Scene";
import { getDictionary, isLocale } from "@/content";
import { pageMetadata } from "@/lib/metadata";

const RETAINER_ART = [
  { id: "nasha", art: nasha, life: "bloom" },
  { id: "irtiqa", art: irtiqa, life: "irtiqa" },
  { id: "muntaha", art: muntaha, life: "bloom" },
] as const;

export async function generateMetadata({ params }: PageProps<"/[lang]/services">): Promise<Metadata> {
  return pageMetadata((await params).lang, "/services", "services");
}

export default async function Services({ params }: PageProps<"/[lang]/services">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dictionary = getDictionary(lang);
  const t = dictionary.services;

  return (
    <>
      <section className="page-top services-top">
        <Scene src={mist} life="grass" eager />
        <div className="wrap split">
          <h1 className="display">
            <Mixed text={t.title} />
          </h1>
          <p className="lead">{t.intro}</p>
        </div>
      </section>

      <section id="build" className="projects">
        <div className="wrap split">
          <h2 className="display" data-reveal>
            <Mixed text={t.buildTitle} />
          </h2>
          <p className="prose">{t.buildIntro}</p>
        </div>
        <ul data-reveal>
          {t.projects.map((project) => (
            <li key={project.name}>
              <h3 className="heading">{project.name}</h3>
              <p>{project.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="activate" className="levels">
        <div className="levels-top">
          <Scene src={grass} life="grass" />
          <div className="wrap">
            <h2 className="display" data-reveal>
              <Mixed text={t.activateTitle} />
            </h2>
            <p className="lead">{t.activateIntro}</p>
          </div>
        </div>
        {t.retainers.map((retainer, i) => (
          <article key={retainer.latin} className={`level level-${RETAINER_ART[i].id}`} data-reveal>
            <Scene src={RETAINER_ART[i].art} life={RETAINER_ART[i].life} sizes="(min-width: 900px) 50vw, 100vw" />
            <div className="level-copy">
              <h3 className="display">
                {lang === "ar" ? (
                  retainer.arabic
                ) : (
                  <>
                    {retainer.latin}{" "}
                    <span lang="ar" className="arabic">
                      {retainer.arabic}
                    </span>
                  </>
                )}
                <br />
                <span className="serif">{retainer.name}</span>
              </h3>
              <p>{retainer.body}</p>
              <h4>{t.includes}</h4>
              <ul>
                {retainer.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>

      <Closing lang={lang} t={dictionary} />
    </>
  );
}
