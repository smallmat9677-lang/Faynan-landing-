import Image from "next/image";
import Link from "next/link";
import type { Dictionary, Locale } from "@/content";
import { FILMS, SERVICE_DOTS, SERVICE_FILM } from "@/lib/films";
import { SERVICES, serviceHref, type ServiceKey } from "@/lib/services";
import { Arrow } from "./Arrow";
import { DotScene } from "./DotScene";

type Props = { lang: Locale; t: Dictionary; except?: ServiceKey };

/** The four services, each in its own colour, with the picture of what it changes. */
export function ServiceTiles({ lang, t, except }: Props) {
  return (
    <ul className="tiles" data-count={except ? 3 : 4}>
      {SERVICES.filter((key) => key !== except).map((key, i) => {
        const service = t.offers.items[key];
        return (
          <li key={key} className={`tile world-${key}`} data-reveal>
            <Link href={serviceHref(lang, key)}>
              <div className="tile-picture">
                <Image
                  src={FILMS[SERVICE_FILM[key]]}
                  alt=""
                  fill
                  sizes="(min-width: 760px) 50vw, 100vw"
                  placeholder="blur"
                />
                <DotScene
                  scene={key}
                  colors={SERVICE_DOTS[key]}
                  states={t.scenes[key].states.map(({ name }) => ({ name }))}
                  loop
                  pause={7 + i * 0.8}
                />
              </div>
              <h3 className="heading">
                {service.name}
                <Arrow />
              </h3>
              <p>{service.line}</p>
              <p className="tile-short">{service.short}</p>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
