"use client";

import { useState } from "react";
import type { Dictionary } from "@/content";
import { DotScene } from "./DotScene";

const DOTS = ["#a9b1da", "#ff7a40"] as const;

/** The usual options beside Faynan. Choosing one shows how much of the flower it grows. */
export function Choice({ t, choose }: { t: Dictionary["home"]["choice"]; choose: string }) {
  const [chosen, setChosen] = useState(0);
  const [touched, setTouched] = useState(false);
  const options = [
    ...t.options.map((option) => ({ ...option, missingLabel: t.missing })),
    { ...t.ours, missingLabel: t.ours.missingLabel },
  ];
  return (
    <div className="choice-stage">
      <DotScene
        scene="choice"
        colors={DOTS}
        states={options}
        state={chosen}
        onState={touched ? undefined : setChosen}
        pause={6}
      />
      <ul aria-label={choose}>
        {options.map((option, i) => (
          <li key={option.name} data-ours={i === options.length - 1}>
            <h3>
              <button
                type="button"
                aria-pressed={i === chosen}
                onClick={() => {
                  setTouched(true);
                  setChosen(i);
                }}
              >
                {option.name}
              </button>
            </h3>
            <dl>
              <dt>{t.gives}</dt>
              <dd>{option.gives}</dd>
              <dt>{option.missingLabel}</dt>
              <dd>{option.missing}</dd>
            </dl>
          </li>
        ))}
      </ul>
    </div>
  );
}
