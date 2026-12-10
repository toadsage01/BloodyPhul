export function Flower({
  className = "",
  holeColor = "var(--color-paper)",
}: {
  className?: string;
  holeColor?: string;
}) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse
          key={a}
          cx="50"
          cy="27"
          rx="16.5"
          ry="27"
          fill="currentColor"
          transform={`rotate(${a} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="13" fill={holeColor} />
    </svg>
  );
}

/** The wordmark: Bl✿✿dy! with फूल beneath — recreated from the logo wall photo. */
export function FlowerLogo({
  className = "",
  tone = "var(--color-ink)",
  holeColor = "var(--color-paper)",
}: {
  className?: string;
  tone?: string;
  holeColor?: string;
}) {
  return (
    <div
      className={`relative inline-flex flex-col items-center leading-none ${className}`}
      style={{ color: tone }}
    >
      <div className="relative flex items-end">
        <span className="font-display tracking-tight">Bl</span>
        <Flower className="mx-[0.02em] h-[0.72em] w-[0.72em] translate-y-[-0.04em]" holeColor={holeColor} />
        <Flower className="mx-[0.02em] h-[0.72em] w-[0.72em] translate-y-[-0.04em]" holeColor={holeColor} />
        <span className="font-display tracking-tight">dy!</span>
      </div>
      <span className="font-groovy -mt-[0.28em] pr-[0.15em] text-[0.62em]">फूल</span>
    </div>
  );
}
