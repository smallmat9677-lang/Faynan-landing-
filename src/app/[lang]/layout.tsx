import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Motion } from "@/components/Motion";
import { Passage } from "@/components/Passage";
import { getDictionary, isLocale, LOCALES } from "@/content";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { SERVICES } from "@/lib/services";
import "../fonts.css";
import "../globals.css";
import "../motion.css";

export const viewport: Viewport = { themeColor: "#d9dfe8" };

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return {
    ...pageMetadata(lang, ""),
    metadataBase: new URL(site.url),
    title: {
      default: "Faynan",
      template: lang === "ar" ? "%s | فينان" : "%s | Faynan",
    },
  };
}

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  const organization = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Faynan",
    alternateName: "فينان",
    url: `${site.url}/${lang}`,
    description: t.meta.description,
    image: `${site.url}/og.jpg`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Riyadh",
      addressCountry: "SA",
    },
    email: site.email,
  };

  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">
          {t.nav.skip}
        </a>
        <Header
          lang={lang}
          nav={t.nav}
          services={SERVICES.map((key) => ({
            key,
            name: t.offers.items[key].name,
            short: t.offers.items[key].short,
          }))}
        />
        <main id="main">{children}</main>
        <Footer lang={lang} t={t} />
        <Motion />
        <Passage />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organization).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
