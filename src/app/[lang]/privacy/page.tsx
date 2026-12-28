import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/content";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  return pageMetadata((await params).lang, "/privacy", "privacy");
}

export default async function Privacy({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang).privacy;

  return (
    <article className="legal page-top wrap">
      <h1 className="display">{t.title}</h1>
      <p>{t.updated}</p>
      {t.sections.map((section, i) => (
        <section key={section.name}>
          <h2 className="heading">{section.name}</h2>
          <p>
            {section.body}
            {i === t.sections.length - 1 && (
              <>
                {" "}
                <a href={`mailto:${site.email}`}>
                  <bdi>{site.email}</bdi>
                </a>
                .
              </>
            )}
          </p>
        </section>
      ))}
    </article>
  );
}
