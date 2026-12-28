import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import hero from "@/assets/films/hero.webp";
import night from "@/assets/films/night.webp";
import { Arrow } from "@/components/Arrow";
import { Clients } from "@/components/Clients";
import { Closing } from "@/components/Closing";
import { Engine } from "@/components/Engine";
import { Film } from "@/components/Film";
import { Mixed } from "@/components/Mixed";
import { ServiceTiles } from "@/components/ServiceTiles";
import { Stats } from "@/components/Stats";
import { getDictionary, isLocale } from "@/content";
import { pageMetadata } from "@/lib/metadata";
import { serviceHref } from "@/lib/services";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  return pageMetadata((await params).lang, "");
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dictionary = getDictionary(lang);
  const t = dictionary.home;
  const quote = dictionary.fleetoo;

  return (
    <>
      <section className="hero">
        <Film name="hero" poster={hero} labels={dictionary.nav} focus={78} eager />
        <div className="wrap hero-copy">
          <h1 className="display">
            <Mixed text={t.hero.title} />
          </h1>
          <p className="lead">{t.hero.lead}</p>
          <div className="actions">
            <Link className="button" href={`/${lang}/contact`}>
              {t.hero.primary}
            </Link>
            <Link className="text-link" href={`/${lang}/engine-check`}>
              {t.hero.secondary}
              <Arrow />
            </Link>
          </div>
        </div>
        <div className="wrap hero-proof">
          <Link className="text-link" href={`/${lang}/work/fleetoo`}>
            {t.hero.proofLink}
            <Arrow />
          </Link>
          <dl>
            {t.hero.proof.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>
                  <bdi>{item.value}</bdi>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Clients title={t.clients} />

      <section className="leaks wrap">
        <div className="section-head" data-reveal>
          <h2 className="display">
            <Mixed text={t.leaks.title} />
          </h2>
          <p>{t.leaks.intro}</p>
        </div>
        <ul>
          {t.leaks.items.map((item) => (
            <li key={item.said} data-reveal>
              <Link href={serviceHref(lang, item.service)}>
                <q>{item.said}</q>
                <span>
                  {item.build}
                  <Arrow />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="engine">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <h2 className="display">
              <Mixed text={t.engine.title} />
            </h2>
            <p>{t.engine.body}</p>
          </div>
          <Engine t={t.engine} />
          <p className="engine-slogan heading" data-reveal>
            <Mixed text={t.engine.slogan} />
          </p>
        </div>
      </section>

      <section className="services wrap">
        <div className="section-head" data-reveal>
          <h2 className="display">
            <Mixed text={t.services.title} />
          </h2>
          <p>{t.services.intro}</p>
        </div>
        <ServiceTiles lang={lang} t={dictionary} />
      </section>

      <section className="results">
        <Film name="night" poster={night} labels={dictionary.nav} focus={68} />
        <div className="wrap">
          <div className="results-copy" data-reveal>
            <h2 className="display">
              <Mixed text={t.results.title} />
            </h2>
            <p className="lead">{t.results.body}</p>
            <Link className="button button-light" href={`/${lang}/work/fleetoo`}>
              {t.results.link}
            </Link>
          </div>
          <Stats stats={quote.stats} />
          <figure data-reveal>
            <blockquote className="heading">{quote.quote}</blockquote>
            <figcaption>{quote.quoteBy}</figcaption>
          </figure>
        </div>
      </section>

      <section className="choice wrap">
        <div className="section-head" data-reveal>
          <h2 className="display">
            <Mixed text={t.choice.title} />
          </h2>
          <p>{t.choice.intro}</p>
        </div>
        <ul>
          {t.choice.options.map((option) => (
            <li key={option.name} data-reveal>
              <h3>{option.name}</h3>
              <dl>
                <dt>{t.choice.gives}</dt>
                <dd>{option.gives}</dd>
                <dt>{t.choice.missing}</dt>
                <dd>{option.missing}</dd>
              </dl>
            </li>
          ))}
          <li className="choice-ours" data-reveal>
            <h3>{t.choice.ours.name}</h3>
            <dl>
              <dt>{t.choice.gives}</dt>
              <dd>{t.choice.ours.gives}</dd>
              <dt>{t.choice.ours.missingLabel}</dt>
              <dd>{t.choice.ours.missing}</dd>
            </dl>
          </li>
        </ul>
      </section>

      <section className="start">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <h2 className="display">
              <Mixed text={t.start.title} />
            </h2>
            <p>{t.start.intro}</p>
          </div>
          <ol data-reveal>
            {t.start.steps.map((step) => (
              <li key={step.name}>
                <h3>{step.name}</h3>
                <p>{step.time}</p>
              </li>
            ))}
          </ol>
          <Link className="text-link" href={`/${lang}/ways-to-work#start`}>
            {t.start.link}
            <Arrow />
          </Link>
        </div>
      </section>

      <Closing lang={lang} t={dictionary} />
    </>
  );
}
