import type { Metadata } from "next";
import { notFound } from "next/navigation";
import night from "@/assets/img/method-night.webp";
import { Closing } from "@/components/Closing";
import { Dunes } from "@/components/Dunes";
import { Mixed } from "@/components/Mixed";
import { Scene } from "@/components/Scene";
import { getDictionary, isLocale } from "@/content";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/method">): Promise<Metadata> {
  return pageMetadata((await params).lang, "/method", "method");
}

export default async function Method({ params }: PageProps<"/[lang]/method">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dictionary = getDictionary(lang);
  const t = dictionary.method;

  return (
    <>
      <section className="method-teaser page-top">
        <div className="wrap split">
          <h1 className="display">
            <Mixed text={t.title} />
          </h1>
          <div className="prose">
            <p>{t.intro}</p>
            <p>{t.pageIntro}</p>
          </div>
        </div>
        <Dunes stages={t.stages} />
      </section>

      <section className="stages">
        <Scene src={night} />
        <div className="wrap">
          <div className="split">
            <h2 className="display" data-reveal>
              <Mixed text={t.pageTitle} />
            </h2>
            <p className="prose">{t.pageNote}</p>
          </div>
          <ol>
            {t.stages.map((stage) => (
              <li key={stage.latin} data-reveal>
                <h3 className="heading">
                  {lang === "ar" ? (
                    stage.arabic
                  ) : (
                    <>
                      {stage.latin}{" "}
                      <span lang="ar" className="arabic">
                        {stage.arabic}
                      </span>
                    </>
                  )}
                  <small>{stage.name}</small>
                </h3>
                <div>
                  <p className="heading serif">{stage.promise}</p>
                  <p>{stage.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="principle">
        <div className="wrap">
          <h2 className="display" data-reveal>
            <Mixed text={t.principle} />
          </h2>
          <p className="lead">{t.principleBody}</p>
        </div>
      </section>

      <Closing lang={lang} t={dictionary} />
    </>
  );
}
