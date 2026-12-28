"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Mixed } from "@/components/Mixed";
import { ar } from "@/content/ar";
import { en } from "@/content/en";

export default function NotFound() {
  const lang = useParams<{ lang: string }>().lang === "ar" ? "ar" : "en";
  const t = (lang === "ar" ? ar : en).notFound;
  return (
    <section className="not-found wrap">
      <h1 className="display">
        <Mixed text={t.title} />
      </h1>
      <p className="lead">{t.body}</p>
      <Link className="button" href={`/${lang}`}>
        {t.link}
      </Link>
    </section>
  );
}
