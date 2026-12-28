import type { Dictionary } from "@/content";

export function Stats({ stats }: { stats: Dictionary["fleetoo"]["stats"] }) {
  return (
    <dl className="stats">
      {stats.map((stat) => (
        <div key={stat.label}>
          <dt>{stat.label}</dt>
          <dd className="stat-value">
            {"unit" in stat && stat.unit && <small>{stat.unit}</small>}
            <bdi dir="ltr">{stat.value}</bdi>
          </dd>
          <dd className="stat-note">{stat.note}</dd>
        </div>
      ))}
    </dl>
  );
}
