"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Arrow } from "@/components/Arrow";
import { Keyed } from "@/components/Keyed";
import { Mixed } from "@/components/Mixed";
import type { Dictionary, Locale } from "@/content";
import { CHECK_KEY } from "@/lib/check";
import { serviceHref } from "@/lib/services";
import { GROWTH, TULIP_HEIGHT, TULIP_WIDTH } from "@/lib/tulip";

const POINTS = { yes: 2, partly: 1, no: 0 } as const;
type Answer = keyof typeof POINTS;
const PARTS = ["existence", "consideration", "demand"] as const;
/** A part counts as built from this many of its six points. */
const BUILT = 5;

/** Nine questions. The logo's tulip grows with every good answer; the gaps say what to build first. */
export function Check({ lang, t }: { lang: Locale; t: Dictionary["check"] }) {
  const [answers, setAnswers] = useState<Answer[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const total = t.questions.length;
  const done = answers.length === total;
  const question = t.questions[answers.length];

  const points = answers.reduce((sum, answer) => sum + POINTS[answer], 0);
  const lit = Math.round((points / (total * 2)) * GROWTH.length);
  const score = (part: string) =>
    t.questions.reduce((sum, q, i) => sum + (q.part === part && answers[i] ? POINTS[answers[i]] : 0), 0);

  // Move the reader, and screen readers, to each new question and to the result.
  useEffect(() => {
    if (answers.length > 0) heading.current?.focus({ preventScroll: true });
  }, [answers.length]);

  const verdict = PARTS.find((part) => score(part) < BUILT) ?? "strong";
  const result = t.results[verdict];
  // The weakest answers first; within the same answer, in the order the engine is built.
  const gaps = t.questions
    .map((q, i) => ({ ...q, points: answers[i] ? POINTS[answers[i]] : 2 }))
    .filter((q) => q.points < 2)
    .sort((a, b) => a.points - b.points)
    .slice(0, 3);

  /** Hands the answers to the contact form, where the visitor can still change them. */
  const keep = () => {
    const lines = t.questions.map((q, i) => `${q.q} ${t.answers[answers[i]]}`);
    try {
      sessionStorage.setItem(CHECK_KEY, [`${t.summary}:`, ...lines].join("\n"));
    } catch {
      // Without storage the form simply opens empty.
    }
  };

  return (
    <section className="check">
      <div className="wrap">
        <div className="check-copy">
          {!done && (
            <>
              <div className="check-intro">
                <h1 className="display">
                  <Mixed text={t.title} />
                </h1>
                <p>
                  <Keyed text={t.intro} />
                </p>
              </div>
              <div className="check-question" key={answers.length}>
                <p>
                  {t.question} {answers.length + 1} {t.of} {total}
                </p>
                <h2 className="heading" ref={heading} tabIndex={-1}>
                  {question.q}
                </h2>
                <div className="check-answers">
                  {(["yes", "partly", "no"] as const).map((answer) => (
                    <button key={answer} type="button" onClick={() => setAnswers([...answers, answer])}>
                      {t.answers[answer]}
                    </button>
                  ))}
                </div>
                {answers.length > 0 && (
                  <button type="button" className="check-back" onClick={() => setAnswers(answers.slice(0, -1))}>
                    {t.back}
                  </button>
                )}
              </div>
            </>
          )}

          {done && (
            <div className="check-result">
              <h1 className="display" ref={heading} tabIndex={-1}>
                <Mixed text={result.title} />
              </h1>
              <p className="lead">{result.body}</p>
              <dl className="check-parts">
                {PARTS.map((part) => (
                  <div key={part}>
                    <dt>
                      {t.parts[part].name} <span>{t.parts[part].ask}</span>
                    </dt>
                    <dd>
                      <meter min={0} max={6} value={score(part)}>
                        {score(part)} {t.of} 6
                      </meter>
                      <bdi>{score(part)}/6</bdi>
                    </dd>
                  </div>
                ))}
              </dl>
              {gaps.length > 0 && (
                <>
                  <h2 className="heading">{t.firstTitle}</h2>
                  <ol className="check-gaps">
                    {gaps.map((gap) => (
                      <li key={gap.build}>
                        <Link href={serviceHref(lang, gap.service)}>
                          {gap.build}
                          <Arrow />
                        </Link>
                      </li>
                    ))}
                  </ol>
                </>
              )}
              <div className="actions">
                <Link className="button" href={`/${lang}/contact`} onClick={keep}>
                  {t.send}
                </Link>
                <button type="button" className="check-back" onClick={() => setAnswers([])}>
                  {t.restart}
                </button>
              </div>
              <p className="check-note">{t.sendNote}</p>
            </div>
          )}
        </div>

        <svg className="check-flower" viewBox={`-2 -2 ${TULIP_WIDTH + 4} ${TULIP_HEIGHT + 4}`} aria-hidden="true">
          {GROWTH.map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} data-lit={i < lit} />
          ))}
        </svg>
      </div>
    </section>
  );
}
