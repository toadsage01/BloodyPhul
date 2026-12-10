export type HudRow = { label: string; lines: string[] };

/** Field-notes column, in the style of a Himalayan trekking map. */
export default function FieldHud({
  rows,
  align = "left",
  className = "",
  tone = "text-inksoft",
}: {
  rows: HudRow[];
  align?: "left" | "right";
  className?: string;
  tone?: string;
}) {
  return (
    <dl
      className={`font-mono text-[9.5px] leading-[1.85] tracking-[0.18em] ${tone} ${
        align === "right" ? "text-right" : "text-left"
      } ${className}`}
    >
      {rows.map((r) => (
        <div key={r.label} className="mb-2.5 last:mb-0">
          <dt className="opacity-70">{r.label}</dt>
          {r.lines.map((l) => (
            <dd key={l} className="text-ink">
              {l}
            </dd>
          ))}
        </div>
      ))}
    </dl>
  );
}
