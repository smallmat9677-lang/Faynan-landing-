import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Keyed } from "@/components/Keyed";
import { Mixed } from "@/components/Mixed";
import { getDictionary, isLocale } from "@/content";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { ContactForm } from "./ContactForm";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  return pageMetadata((await params).lang, "/contact", "contact");
}

export default async function Contact({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { contact, process } = getDictionary(lang);

  return (
    <section className="contact page-top">
      <div className="wrap">
        <div>
          <h1 className="display">
            <Mixed text={contact.title} />
          </h1>
          <p className="lead">
            <Keyed text={contact.intro} />
          </p>
          <h2>{contact.nextTitle}</h2>
          <ol className="contact-next">
            {process.steps.slice(0, 3).map((step) => (
              <li key={step.name}>
                <h3>{step.name}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
          <p>
            {contact.direct}{" "}
            <a href={`mailto:${site.email}`}>
              <bdi>{site.email}</bdi>
            </a>
          </p>
        </div>
        <ContactForm t={contact} />
      </div>
    </section>
  );
}
