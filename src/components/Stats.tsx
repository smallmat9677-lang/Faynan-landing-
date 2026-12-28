import type { Dictionary } from "@/content";
import { CountUp } from "./CountUp";

export function Stats({ stats }: { stats: Dictionary["fleetoo"]["stats"] }) {
  return (
    <dl className="stats" data-reveal>
      {stats.map((stat) => (
        <div key={stat.label}>
          <dt>{stat.label}</dt>
          <dd className="stat-value">
            {"unit" in stat && stat.unit && <small>{stat.unit}</small>}
            <CountUp value={stat.value} />
          </dd>
          <dd className="stat-note">{stat.note}</dd>
        </div>
      ))}
    </dl>
  );
}
