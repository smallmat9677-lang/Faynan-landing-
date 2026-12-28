import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import alhai from "@/assets/clients/alhai.svg";
import almurjan from "@/assets/clients/almurjan.svg";
import data from "@/assets/clients/data.svg";
import ecomaster from "@/assets/clients/ecomaster.svg";
import fleetoo from "@/assets/clients/fleetoo.svg";
import hotelPlus from "@/assets/clients/hotel-plus.svg";
import jeetak from "@/assets/clients/jeetak.svg";
import morashid from "@/assets/clients/morashid.svg";
import reeva from "@/assets/clients/reeva.svg";
import virtualGreens from "@/assets/clients/virtual-greens.svg";
import activateArt from "@/assets/img/activate.webp";
import buildArt from "@/assets/img/build.webp";
import fleetooPortrait from "@/assets/img/fleetoo-portrait.webp";
import fleetooWide from "@/assets/img/fleetoo-wide.webp";
import heroPortrait from "@/assets/img/hero-portrait.webp";
import heroWide from "@/assets/img/hero-wide.webp";
import pillarBrand from "@/assets/img/pillar-brand.webp";
import pillarDemand from "@/assets/img/pillar-demand.webp";
import pillarInfrastructure from "@/assets/img/pillar-infrastructure.webp";
import pillarSales from "@/assets/img/pillar-sales.webp";
import whyArt from "@/assets/img/why.webp";
import { Arrow } from "@/components/Arrow";
import { Bloom } from "@/components/Bloom";
import { Closing } from "@/components/Closing";
import { Dunes } from "@/components/Dunes";
import { Mixed } from "@/components/Mixed";
import { MotionToggle } from "@/components/MotionToggle";
import { Scene } from "@/components/Scene";
import { Stats } from "@/components/Stats";
import { getDictionary, isLocale } from "@/content";
import { pageMetadata } from "@/lib/metadata";

const CLIENTS = [
  { src: fleetoo, name: "Fleetoo" },
  { src: data, name: "Data" },
  { src: alhai, name: "Alhai" },
  { src: ecomaster, name: "Ecomaster" },
  { src: reeva, name: "Reeva" },
  { src: hotelPlus, name: "Hotel Plus" },
  { src: morashid, name: "Morashid" },
  { src: jeetak, name: "جيتك" },
  { src: almurjan, name: "Almurjan" },
  { src: virtualGreens, name: "The Virtual Greens" },
];

const PILLAR_ART = [pillarBrand, pillarInfrastructure, pillarDemand, pillarSales];

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  return pageMetadata((await params).lang, "");
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
      <section className="hero">
        <Scene src={heroWide} portrait={heroPortrait} life="hero" eager />
        <div className="wrap hero-copy">
          <h1 className="display">
            <Mixed text={t.hero.title} />
          </h1>
          <p className="lead">{t.hero.lead}</p>
          <div className="actions">
            <Link className="button" href={`/${lang}/contact`}>
              {t.hero.primary}
            </Link>
            <Link className="text-link" href={`/${lang}/work/fleetoo`}>
              {t.hero.secondary}
              <Arrow />
            </Link>
          </div>
        </div>
        <div className="wrap hero-motion">
          <MotionToggle pause={t.nav.pauseMotion} play={t.nav.playMotion} />
        </div>
      </section>

      <section className="clients">
        <h2 className="heading wrap" data-reveal>
          <Mixed text={t.clients.title} />
        </h2>
        <ul data-reveal>
          {CLIENTS.map((client) => (
            <li key={client.name}>
              <Image src={client.src} alt={client.name} unoptimized />
            </li>
          ))}
        </ul>
      </section>

      <section className="who wrap">
        <h2 className="display" data-reveal>
          <Mixed text={t.who.title} />
        </h2>
        <div className="prose" data-reveal>
          {t.who.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <Bloom>
        <p className="display">
          <Mixed text={t.bloom.first} />
          <br />
          <Mixed text={t.bloom.second} />
        </p>
      </Bloom>

      <section className="pillars">
        <h2 className="display wrap" data-reveal>
          <Mixed text={t.pillars.title} />
        </h2>
        <ul>
          {t.pillars.items.map((pillar, i) => (
            <li key={pillar.name} data-reveal data-progress>
              <Scene src={PILLAR_ART[i]} sizes="(min-width: 800px) 50vw, 100vw" />
              <div className="wrap">
                <h3 className="heading">{pillar.name}</h3>
                <p>{pillar.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="model" data-progress>
        <div className="model-build">
          <Scene src={buildArt} />
          <div className="wrap">
            <h2 className="giant" data-reveal="rise">
              <span>{t.model.build.name}</span>
            </h2>
            <div className="model-copy" data-reveal>
              <p className="lead">{t.model.build.tagline}</p>
              <p>{t.model.build.body}</p>
              <Link className="text-link" href={`/${lang}/services#build`}>
                {t.model.build.link}
                <Arrow />
              </Link>
            </div>
          </div>
        </div>
        <div className="model-activate">
          <Scene src={activateArt} />
          <div className="wrap">
            <h2 className="giant" data-reveal="streak" data-text={t.model.activate.name}>
              <span>{t.model.activate.name}</span>
            </h2>
            <div className="model-copy" data-reveal>
              <p className="lead">{t.model.activate.tagline}</p>
              <p>{t.model.activate.body}</p>
              <Link className="text-link" href={`/${lang}/services#activate`}>
                {t.model.activate.link}
                <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="method-teaser">
        <div className="wrap split">
          <h2 className="display" data-reveal>
            <Mixed text={t.method.title} />
          </h2>
          <div className="prose" data-reveal>
            <p>{t.method.intro}</p>
            <Link className="text-link" href={`/${lang}/method`}>
              {t.method.link}
              <Arrow />
            </Link>
          </div>
        </div>
        <Dunes stages={t.method.stages} />
      </section>

      <section className="results">
        <Scene src={fleetooWide} portrait={fleetooPortrait} life="fleetoo" />
        <div className="wrap">
          <h2 className="display" data-reveal>
            <Mixed text={t.fleetoo.teaserTitle} />
          </h2>
          <p className="lead">{t.fleetoo.teaserBody}</p>
          <Stats stats={t.fleetoo.stats} />
          <Link className="text-link" href={`/${lang}/work/fleetoo`}>
            {t.fleetoo.link}
            <Arrow />
          </Link>
        </div>
      </section>

      <section className="why">
        <Scene src={whyArt} life="bloom" />
        <div className="wrap">
          <h2 className="display" data-reveal>
            <Mixed text={t.why.title} />
          </h2>
          <p className="lead">{t.why.intro}</p>
          <ul data-reveal>
            {t.why.items.map((item) => (
              <li key={item.name}>
                <h3>{item.name}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Closing lang={lang} t={t} />
    </>
  );
}
