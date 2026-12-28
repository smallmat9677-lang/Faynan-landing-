import Link from "next/link";
import type { Dictionary, Locale } from "@/content";
import { SERVICES, serviceHref, type ServiceKey } from "@/lib/services";
import { Arrow } from "./Arrow";
import { Artefact } from "./Artefact";

type Props = { lang: Locale; t: Dictionary; except?: ServiceKey };

/** The four services, each with a drawing of what it leaves behind. */
export function ServiceTiles({ lang, t, except }: Props) {
  return (
    <ul className="tiles" data-count={except ? 3 : 4}>
      {SERVICES.filter((key) => key !== except).map((key) => {
        const service = t.offers.items[key];
        return (
          <li key={key} className={`tile tint-${key}`} data-reveal>
            <Link href={serviceHref(lang, key)}>
              <Artefact kind={key} lang={lang} />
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
