import Image from "next/image";
import Link from "next/link";
import logoInk from "@/assets/brand/faynan-ink.svg";
import type { Dictionary, Locale } from "@/content";
import { site } from "@/content/site";

export function Footer({ lang, t }: { lang: Locale; t: Dictionary }) {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <Image src={logoInk} alt="Faynan فينان" height={92} unoptimized />
        <p>
          {t.footer.descriptor}
          <br />
          {t.footer.place}
          <br />
          <a href={`mailto:${site.email}`} dir="ltr">
            {site.email}
          </a>
        </p>
        <ul>
          <li>
            <Link href={`/${lang}/services`}>{t.nav.services}</Link>
          </li>
          <li>
            <Link href={`/${lang}/method`}>{t.nav.method}</Link>
          </li>
          <li>
            <Link href={`/${lang}/work/fleetoo`}>{t.nav.work}</Link>
          </li>
          <li>
            <Link href={`/${lang}/contact`}>{t.nav.contact}</Link>
          </li>
        </ul>
        {site.social.length > 0 && (
          <ul>
            {site.social.map((profile) => (
              <li key={profile.href}>
                <a href={profile.href}>{profile.label}</a>
              </li>
            ))}
          </ul>
        )}
      </div>
      <p className="wrap footer-legal">
        © {new Date().getFullYear()} {lang === "ar" ? "فينان" : "Faynan"}. {t.footer.rights}
      </p>
    </footer>
  );
}
