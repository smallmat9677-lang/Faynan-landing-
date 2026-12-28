import Link from "next/link";
import type { Dictionary, Locale } from "@/content";
import { Arrow } from "./Arrow";
import { Film } from "./Film";
import { Keyed } from "./Keyed";
import { Mixed } from "./Mixed";

/** The last word on every page: the single flower of the home page has become a valley. */
export function Closing({ lang, t, check = true }: { lang: Locale; t: Dictionary; check?: boolean }) {
  return (
    <section className="closing">
      <Film name="meadow" labels={t.nav} focus={70} />
      <div className="wrap" data-reveal>
        <h2 className="display">
          <Mixed text={t.closing.title} />
        </h2>
        <p className="lead">
          <Keyed text={t.closing.body} />
        </p>
        <div className="actions">
          <Link className="button" href={`/${lang}/contact`}>
            {t.closing.cta}
          </Link>
          {check && (
            <Link className="text-link" href={`/${lang}/engine-check`}>
              {t.closing.secondary}
              <Arrow />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
