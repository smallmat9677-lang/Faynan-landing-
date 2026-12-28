import type { Metadata } from "next";
import { notFound } from "next/navigation";
import dunes from "@/assets/films/dunes.webp";
import { Closing } from "@/components/Closing";
import { Film } from "@/components/Film";
import { Mixed } from "@/components/Mixed";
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
      <section className="method-top">
        <Film name="dunes" poster={dunes} labels={dictionary.nav} focus={52} eager />
        <div className="wrap">
          <h1 className="display">
            <Mixed text={t.title} />
          </h1>
          <p className="lead">{t.intro}</p>
        </div>
      </section>

      <section className="stages wrap">
        <div className="section-head" data-reveal>
          <h2 className="display">
            <Mixed text={t.pageTitle} />
          </h2>
          <div>
            <p>{t.pageIntro}</p>
            <p>{t.pageNote}</p>
          </div>
        </div>
        <ol>
          {t.stages.map((stage) => (
            <li key={stage.latin} data-reveal>
              <p className="stages-arabic" lang="ar">
                {stage.arabic}
              </p>
              <h3 className="heading">
                {lang === "en" && <span>{stage.latin}. </span>}
                {stage.name}
              </h3>
              <p className="lead serif">{stage.promise}</p>
              <p>{stage.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="principle">
        <div className="wrap" data-reveal>
          <h2 className="display">
            <Mixed text={t.principle} />
          </h2>
          <p className="lead">{t.principleBody}</p>
        </div>
      </section>

      <Closing lang={lang} t={dictionary} />
    </>
  );
}
