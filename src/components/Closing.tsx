import Link from "next/link";
import flower from "@/assets/img/footer.webp";
import type { Dictionary, Locale } from "@/content";
import { Mixed } from "./Mixed";
import { Scene } from "./Scene";

export function Closing({ lang, t }: { lang: Locale; t: Dictionary }) {
  return (
    <section className="closing">
      <Scene src={flower} life="bloom" />
      <div className="wrap">
        <h2 className="display" data-reveal>
          <Mixed text={t.closing.title} />
        </h2>
        <Link className="button" href={`/${lang}/contact`}>
          {t.closing.cta}
        </Link>
      </div>
    </section>
  );
}
