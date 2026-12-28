import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Closing } from "@/components/Closing";
import { DotScene } from "@/components/DotScene";
import { Film } from "@/components/Film";
import { Keyed } from "@/components/Keyed";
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
      <section className="method-top world-method">
        <Film name="silk" labels={dictionary.nav} focus={60} eager />
        <div className="wrap">
          <h1 className="display">
            <Mixed text={t.title} />
          </h1>
          <p className="lead">
            <Keyed text={t.intro} />
          </p>
        </div>
      </section>

      <section className="world-scene world-method">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <h2 className="display">
              <Mixed text={t.pageTitle} />
            </h2>
            <div>
              <p>
                <Keyed text={t.pageIntro} />
              </p>
              <p>
                <Keyed text={t.pageNote} />
              </p>
            </div>
          </div>
          <DotScene scene="method" colors={["#ffffff", "#e2431f"]} {...dictionary.scenes.method} />
        </div>
      </section>

      <section className="stages wrap">
        <h2 className="hidden-text">{dictionary.scenes.method.choose}</h2>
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
          <p className="lead">
            <Keyed text={t.principleBody} />
          </p>
        </div>
      </section>

      <Closing lang={lang} t={dictionary} />
    </>
  );
}
