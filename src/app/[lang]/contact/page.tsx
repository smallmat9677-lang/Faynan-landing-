import type { Metadata } from "next";
import { notFound } from "next/navigation";
import processArt from "@/assets/img/process.webp";
import { Mixed } from "@/components/Mixed";
import { Scene } from "@/components/Scene";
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
    <>
      <section className="contact page-top">
        <div className="wrap split">
          <div>
            <h1 className="display">
              <Mixed text={contact.title} />
            </h1>
            <p className="lead">{contact.intro}</p>
            <a className="text-link" href={`mailto:${site.email}`} dir="ltr">
              {site.email}
            </a>
          </div>
          <ContactForm t={contact} />
        </div>
      </section>

      <section className="process" data-reveal>
        <Scene src={processArt} />
        <div className="wrap">
          <h2 className="display" data-reveal>
            <Mixed text={process.title} />
          </h2>
          <p className="lead">{process.intro}</p>
          <ol>
            {process.steps.map((step) => (
              <li key={step.name} data-reveal>
                <h3 className="heading">{step.name}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
