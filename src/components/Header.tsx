"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import logoInk from "@/assets/brand/faynan-ink.svg";
import logoWhite from "@/assets/brand/faynan-white.svg";
import type { Dictionary, Locale } from "@/content";

/** Pages whose first screen is dark, so the header starts in white. */
const DARK_TOP = ["/work/fleetoo"];

export function Header({ lang, nav }: { lang: Locale; nav: Dictionary["nav"] }) {
  const pathname = usePathname();
  const path = pathname.replace(/^\/(en|ar)(?=\/|$)/, "");
  const [scrolled, setScrolled] = useState(false);
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === pathname; // navigating closes the menu

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpenedAt(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const other: Locale = lang === "en" ? "ar" : "en";
  const links = [
    { href: `/${lang}/services`, label: nav.services },
    { href: `/${lang}/method`, label: nav.method },
    { href: `/${lang}/work/fleetoo`, label: nav.work },
  ];
  const dark = DARK_TOP.includes(path) && !scrolled && !open;

  return (
    <header className="header" data-solid={scrolled || open} data-dark={dark} data-open={open}>
      <div className="wrap header-row">
        <Link href={`/${lang}`} className="header-logo" aria-label={nav.home}>
          <Image src={dark ? logoWhite : logoInk} alt="" height={44} loading="eager" unoptimized />
        </Link>
        <nav id="site-nav" className="header-nav">
          {links.map((link) => (
            <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined}>
              {link.label}
            </Link>
          ))}
          <Link href={`/${other}${path}`} lang={other} hrefLang={other}>
            {nav.otherLanguage}
          </Link>
        </nav>
        <Link href={`/${lang}/contact`} className="button button-small">
          {nav.cta}
        </Link>
        <button
          type="button"
          className="header-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpenedAt(open ? null : pathname)}
        >
          {open ? nav.close : nav.menu}
        </button>
      </div>
    </header>
  );
}
