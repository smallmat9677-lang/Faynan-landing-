import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Closing } from "@/components/Closing";
import { Mixed } from "@/components/Mixed";
import { getDictionary, isLocale } from "@/content";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/ways-to-work">): Promise<Metadata> {
  return pageMetadata((await params).lang, "/ways-to-work", "ways");
}

export default async function Ways({ params }: PageProps<"/[lang]/ways-to-work">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dictionary = getDictionary(lang);
  const t = dictionary.ways;
  const { process } = dictionary;

  const questions = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faq.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <>
      <section className="page-top wrap">
        <h1 className="display">
          <Mixed text={t.title} />
        </h1>
        <p className="lead">{t.intro}</p>
      </section>

      <section className="models wrap">
        {[t.build, t.activate].map((model) => (
          <article key={model.name} data-reveal>
            <h2 className="display">{model.name}</h2>
            <p className="lead">{model.tagline}</p>
            <ul>
              {model.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p className="models-fit">{model.fit}</p>
          </article>
        ))}
      </section>

      <section className="levels wrap">
        <div className="section-head" data-reveal>
          <h2 className="display">
            <Mixed text={t.levelsTitle} />
          </h2>
          <p>{t.levelsIntro}</p>
        </div>
        <ol>
          {t.retainers.map((level) => (
            <li key={level.latin} data-reveal>
              <h3>
                <span className="display">{level.name}</span>
                <span className="levels-name">
                  {lang === "en" && `${level.latin} `}
                  <span lang="ar">{level.arabic}</span>
                </span>
              </h3>
              <p>{level.body}</p>
              <h4>{t.includes}</h4>
              <ul>
                {level.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="process" id="start">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <h2 className="display">
              <Mixed text={process.title} />
            </h2>
            <p>{process.intro}</p>
          </div>
          <ol>
            {process.steps.map((step, i) => (
              <li key={step.name} data-reveal>
                <h3 className="heading">{step.name}</h3>
                <p className="process-time">{dictionary.home.start.steps[i].time}</p>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="faq wrap">
        <h2 className="display" data-reveal>
          <Mixed text={t.faqTitle} />
        </h2>
        <div>
          {t.faq.map(({ q, a }) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <Closing lang={lang} t={dictionary} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(questions).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
