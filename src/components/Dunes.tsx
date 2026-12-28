import dunes from "@/assets/img/method-day.webp";
import type { Dictionary } from "@/content";
import { Scene } from "./Scene";

/** The three stages of the method, standing on rising dunes. */
export function Dunes({ stages }: { stages: Dictionary["method"]["stages"] }) {
  return (
    <div className="dunes">
      <Scene src={dunes} life="dunes" />
      <ol data-reveal>
        {stages.map((stage, i) => (
          <li key={stage.latin} data-reveal-when={i === 0 ? "" : undefined}>
            <span lang="ar" className="arabic">
              {stage.arabic}
            </span>{" "}
            <span>{stage.name}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
