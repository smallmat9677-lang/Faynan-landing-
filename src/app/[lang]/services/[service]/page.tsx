import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/Arrow";
import { Closing } from "@/components/Closing";
import { DotScene } from "@/components/DotScene";
import { Film } from "@/components/Film";
import { Keyed, plain } from "@/components/Keyed";
import { Mixed } from "@/components/Mixed";
import { ServiceTiles } from "@/components/ServiceTiles";
import { getDictionary, isLocale } from "@/content";
import { site } from "@/content/site";
import { SERVICE_DOTS, SERVICE_FILM } from "@/lib/films";
import { pageMetadata } from "@/lib/metadata";
import { isService, SERVICES, serviceHref, type ServiceKey } from "@/lib/services";

export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map((service) => ({ service }));

/** Which part of the Fleetoo engine belongs to which service. Branding is told by the client's own quote. */
const FLEETOO_PART: Partial<Record<ServiceKey, number>> = {
  infrastructure: 0,
  demand: 1,
  sales: 2,
};

export async function generateMetadata({ params }: PageProps<"/[lang]/services/[service]">): Promise<Metadata> {
  const { lang, service } = await params;
  return isService(service) ? pageMetadata(lang, `/services/${service}`, service) : {};
}

export default async function Service({ params }: PageProps<"/[lang]/services/[service]">) {
  const { lang, service } = await params;
  if (!isLocale(lang) || !isService(service)) notFound();
  const dictionary = getDictionary(lang);
  const labels = dictionary.offers;
  const t = labels.items[service];
  const part = FLEETOO_PART[service];
  const scene = dictionary.scenes[service];

  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: t.name,
    description: plain(t.lead),
    url: `${site.url}${serviceHref(lang, service)}`,
    areaServed: { "@type": "Country", name: "Saudi Arabia" },
    provider: { "@type": "ProfessionalService", name: "Faynan", url: site.url },
  };

  return (
    <>
      <section className={`service-top world-${service}`}>
        <Film name={SERVICE_FILM[service]} labels={dictionary.nav} focus={78} eager />
        <div className="wrap">
          <div>
            <p className="service-name">{t.name}</p>
            <h1 className="display">
              <Mixed text={t.title} />
            </h1>
            <p className="lead">
              <Keyed text={t.lead} />
            </p>
            <div className="actions">
              <Link className="button" href={`/${lang}/contact`}>
                {dictionary.nav.cta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className={`world-scene world-${service}`}>
        <div className="wrap">
          <div className="section-head" data-reveal>
            <h2 className="display">
              <Mixed text={scene.title} />
            </h2>
            <p>
              <Keyed text={scene.body} />
            </p>
          </div>
          <DotScene scene={service} colors={SERVICE_DOTS[service]} choose={scene.choose} states={scene.states} />
        </div>
      </section>

      <section className={`signs wrap tint-${service}`}>
        <h2 className="heading" data-reveal>
          <Mixed text={labels.signsTitle} />
        </h2>
        <ul data-reveal>
          {t.signs.map((sign) => (
            <li key={sign}>
              <Keyed text={sign} />
            </li>
          ))}
        </ul>
      </section>

      <section className={`deliverables tint-${service}`}>
        <div className="wrap">
          <h2 className="display" data-reveal>
            <Mixed text={labels.deliverablesTitle} />
          </h2>
          <ul>
            {t.deliverables.map((item) => (
              <li key={item.name} data-reveal>
                <h3 className="heading">{item.name}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
          <p className="deliverables-how">
            <strong>{labels.howTitle}</strong>
            <span>{t.how}</span>
            <Link className="text-link" href={`/${lang}/ways-to-work`}>
              {dictionary.nav.ways}
              <Arrow />
            </Link>
          </p>
        </div>
      </section>

      <section className="service-proof">
        <div className="wrap" data-reveal>
          <h2>
            <Mixed text={labels.proofTitle} />
          </h2>
          <div>
            {part === undefined ? (
              <figure>
                <blockquote className="heading">{dictionary.fleetoo.quote}</blockquote>
                <figcaption>{dictionary.fleetoo.quoteBy}</figcaption>
              </figure>
            ) : (
              <p className="heading">{dictionary.fleetoo.built[part].body}</p>
            )}
            <Link className="text-link" href={`/${lang}/work/fleetoo`}>
              {dictionary.home.results.link}
              <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <section className="services wrap">
        <h2 className="heading">
          <Mixed text={labels.otherTitle} />
        </h2>
        <ServiceTiles lang={lang} t={dictionary} except={service} />
      </section>

      <Closing lang={lang} t={dictionary} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(data).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
