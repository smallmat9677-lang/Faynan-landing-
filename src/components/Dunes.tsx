import dunes from "@/assets/img/method-day.webp";
import type { Dictionary } from "@/content";
import { Scene } from "./Scene";

/** The three stages of the method, standing on rising dunes. */
export function Dunes({ stages }: { stages: Dictionary["method"]["stages"] }) {
  return (
    <div className="dunes">
      <Scene src={dunes} />
      <ol>
        {stages.map((stage) => (
          <li key={stage.latin}>
            <span lang="ar" className="arabic">
              {stage.arabic}
            </span>
            <span>{stage.name}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
