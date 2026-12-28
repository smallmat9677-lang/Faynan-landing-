import Link from "next/link";
import valley from "@/assets/films/valley.webp";
import type { Dictionary, Locale } from "@/content";
import { Arrow } from "./Arrow";
import { Film } from "./Film";
import { Mixed } from "./Mixed";

/** The last word on every page: the single flower of the home page has become a valley. */
export function Closing({ lang, t, check = true }: { lang: Locale; t: Dictionary; check?: boolean }) {
  return (
    <section className="closing">
      <Film name="valley" poster={valley} labels={t.nav} focus={40} />
      <div className="wrap" data-reveal>
        <h2 className="display">
          <Mixed text={t.closing.title} />
        </h2>
        <p className="lead">{t.closing.body}</p>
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
