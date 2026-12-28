import Image from "next/image";
import Link from "next/link";
import logoWhite from "@/assets/brand/faynan-white.svg";
import type { Dictionary, Locale } from "@/content";
import { site } from "@/content/site";
import { SERVICES, serviceHref } from "@/lib/services";

export function Footer({ lang, t }: { lang: Locale; t: Dictionary }) {
  const company = [
    { href: `/${lang}/ways-to-work`, label: t.nav.ways },
    { href: `/${lang}/method`, label: t.nav.method },
    { href: `/${lang}/work/fleetoo`, label: t.nav.work },
    { href: `/${lang}/about`, label: t.nav.about },
    { href: `/${lang}/engine-check`, label: t.nav.check },
  ];
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <div className="footer-brand">
          <Image src={logoWhite} alt="Faynan فينان" height={76} unoptimized />
          <p>
            {t.footer.descriptor}
            <br />
            {t.footer.place}
          </p>
        </div>
        <nav aria-label={t.footer.services}>
          <h2>{t.footer.services}</h2>
          <ul>
            {SERVICES.map((key) => (
              <li key={key}>
                <Link href={serviceHref(lang, key)}>{t.offers.items[key].name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={t.footer.company}>
          <h2>{t.footer.company}</h2>
          <ul>
            {company.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2>{t.footer.contact}</h2>
          <ul>
            <li>
              <a href={`mailto:${site.email}`} dir="ltr">
                {site.email}
              </a>
            </li>
            <li>
              <Link href={`/${lang}/contact`}>{t.nav.cta}</Link>
            </li>
            {site.social.map((profile) => (
              <li key={profile.href}>
                <a href={profile.href}>{profile.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="wrap footer-legal">
        <span>
          © {new Date().getFullYear()} {lang === "ar" ? "فينان" : "Faynan"}. {t.footer.rights}
        </span>
        <Link href={`/${lang}/privacy`}>{t.nav.privacy}</Link>
      </p>
    </footer>
  );
}
