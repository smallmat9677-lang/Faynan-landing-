"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import logoInk from "@/assets/brand/faynan-ink.svg";
import logoWhite from "@/assets/brand/faynan-white.svg";
import type { Dictionary, Locale } from "@/content";
import { SERVICES, serviceHref } from "@/lib/services";

/** Pages whose first screen is dark, so the header starts in white. */
const DARK_TOP = ["/work/fleetoo", "/about", "/services/brand"];

type Props = {
  lang: Locale;
  nav: Dictionary["nav"];
  services: { key: (typeof SERVICES)[number]; name: string; short: string }[];
};

export function Header({ lang, nav, services }: Props) {
  const pathname = usePathname();
  const path = pathname.replace(/^\/(en|ar)(?=\/|$)/, "");
  const [scrolled, setScrolled] = useState(false);
  // Remembering where a menu was opened closes it on navigation.
  const [menuAt, setMenuAt] = useState<string | null>(null);
  const [servicesAt, setServicesAt] = useState<string | null>(null);
  const menu = menuAt === pathname;
  const list = servicesAt === pathname;
  const dropdown = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menu && !list) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (list) dropdown.current?.querySelector("button")?.focus();
      setMenuAt(null);
      setServicesAt(null);
    };
    const onPress = (event: PointerEvent) => {
      if (!menu && !dropdown.current?.contains(event.target as Node)) setServicesAt(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPress);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPress);
    };
  }, [menu, list]);

  const other: Locale = lang === "en" ? "ar" : "en";
  const links = [
    { href: `/${lang}/ways-to-work`, label: nav.ways },
    { href: `/${lang}/method`, label: nav.method },
    { href: `/${lang}/work/fleetoo`, label: nav.work },
    { href: `/${lang}/about`, label: nav.about },
  ];
  const dark = DARK_TOP.includes(path) && !scrolled && !menu && !list;
  const current = (href: string) => (pathname === href ? ("page" as const) : undefined);

  return (
    <header className="header" data-solid={scrolled || menu || list} data-dark={dark} data-open={menu}>
      <div className="wrap header-row">
        <Link href={`/${lang}`} className="header-logo" aria-label={nav.home}>
          <Image src={dark ? logoWhite : logoInk} alt="" height={44} loading="eager" unoptimized />
        </Link>
        <nav id="site-nav" className="header-nav">
          <div
            ref={dropdown}
            className="header-services"
            onBlur={(event) => {
              // In the phone menu the list stays open, so nothing moves under a tap.
              if (!menu && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget))
                setServicesAt(null);
            }}
          >
            <button
              type="button"
              aria-expanded={list}
              aria-controls="services-menu"
              data-current={path.startsWith("/services")}
              onClick={() => setServicesAt(list ? null : pathname)}
            >
              {nav.services}
              <svg
                viewBox="0 0 10 6"
                width="10"
                height="6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="m1 1 4 4 4-4" />
              </svg>
            </button>
            <div id="services-menu" className="services-menu" hidden={!list}>
              <ul>
                {services.map((service) => (
                  <li key={service.key}>
                    <Link href={serviceHref(lang, service.key)} aria-current={current(serviceHref(lang, service.key))}>
                      <strong>{service.name}</strong>
                      <span>{service.short}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="services-menu-foot">
                <Link href={`/${lang}/services`}>{nav.allServices}</Link>
                <Link href={`/${lang}/engine-check`}>
                  <strong>{nav.check}</strong>
                  <span>{nav.checkHint}</span>
                </Link>
              </div>
            </div>
          </div>
          {links.map((link) => (
            <Link key={link.href} href={link.href} aria-current={current(link.href)}>
              {link.label}
            </Link>
          ))}
          <Link href={`/${other}${path}`} lang={other} hrefLang={other} className="header-language">
            {nav.otherLanguage}
          </Link>
        </nav>
        <Link href={`/${lang}/contact`} className="button button-small">
          {nav.cta}
        </Link>
        <button
          type="button"
          className="header-toggle"
          aria-expanded={menu}
          aria-controls="site-nav"
          onClick={() => setMenuAt(menu ? null : pathname)}
        >
          {menu ? nav.close : nav.menu}
        </button>
      </div>
    </header>
  );
}
