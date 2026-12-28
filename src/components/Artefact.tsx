import type { Locale } from "@/content";
import type { ServiceKey } from "@/lib/services";

const WORDS = {
  en: {
    brand: ["Who you are", "What you stand for", "Why the market should care"],
    infrastructure: ["Visitor", "Enquiry", "Qualified", "Won"],
    demand: ["Founder posts", "Company social", "Newsletter", "Blog", "Event"],
    weeks: "Week",
    sales: ["Sales deck", "Playbook", "Case study", "Proposal"],
  },
  ar: {
    brand: ["من أنتم", "ماذا تمثّلون", "لماذا يهتمّ بكم السوق"],
    infrastructure: ["زائر", "استفسار", "مؤهّل", "عميل"],
    demand: ["منشورات المؤسّس", "منصّات الشركة", "النشرة", "المدوّنة", "فعالية"],
    weeks: "أسبوع",
    sales: ["عرض البيع", "الدليل", "دراسة حالة", "عرض السعر"],
  },
};

/** Which weeks of an example month each channel is active: founder, company, newsletter, blog, event. */
const RHYTHM = [
  [3, 2, 3, 2],
  [2, 2, 2, 2],
  [1, 0, 1, 0],
  [0, 1, 0, 1],
  [0, 0, 1, 0],
];

/** A small drawing of what a service leaves behind. Decorative: the text beside it says the same. */
export function Artefact({ kind, lang }: { kind: ServiceKey; lang: Locale }) {
  const words = WORDS[lang];

  if (kind === "brand") {
    return (
      <div className="artefact artefact-brand" aria-hidden="true">
        <p className="specimen">
          <span lang="en">Aa</span>
          <span lang="ar">أب</span>
        </p>
        <ol>
          {words.brand.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ol>
        <div className="swatches">
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
    );
  }

  if (kind === "infrastructure") {
    return (
      <div className="artefact artefact-infrastructure" aria-hidden="true">
        {words.infrastructure.map((stage, column) => (
          <div key={stage}>
            <span>{stage}</span>
            {Array.from({ length: 5 - column }, (_, i) => (
              <i key={i} />
            ))}
          </div>
        ))}
      </div>
    );
  }

  if (kind === "demand") {
    return (
      <div className="artefact artefact-demand" aria-hidden="true">
        {words.demand.map((channel, row) => (
          <div key={channel}>
            <span>{channel}</span>
            {RHYTHM[row].map((times, week) => (
              <b key={week}>
                {Array.from({ length: times }, (_, i) => (
                  <i key={i} />
                ))}
              </b>
            ))}
          </div>
        ))}
        <div className="artefact-weeks">
          <span />
          {[1, 2, 3, 4].map((week) => (
            <b key={week}>
              {words.weeks} {week}
            </b>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="artefact artefact-sales" aria-hidden="true">
      {words.sales.map((page) => (
        <div key={page}>
          <span>{page}</span>
          <i />
          <i />
          <i />
        </div>
      ))}
    </div>
  );
}
