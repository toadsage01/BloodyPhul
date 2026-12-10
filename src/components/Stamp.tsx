/** Rotating rubber-stamp badge: "PHOOL JO MURJHAAYE NAHIN · हाथ का बना · RECYCLED ·" */
export default function Stamp({
  className = "",
  text = "PHOOL JO MURJHAAYE NAHIN • हाथ का बना • RECYCLED FIBRE • ",
  centerLabel = "फूल",
}: {
  className?: string;
  text?: string;
  centerLabel?: string;
}) {
  return (
    <div className={`relative select-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 120 120" className="h-full w-full animate-spin-slow">
        <defs>
          <path
            id="stamp-circle"
            d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
            fill="none"
          />
        </defs>
        <circle
          cx="60"
          cy="60"
          r="57"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <circle
          cx="60"
          cy="60"
          r="30"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
        <text
          fontSize="10.5"
          letterSpacing="1.5"
          fill="currentColor"
          style={{ fontFamily: "var(--font-courier), monospace", fontWeight: 700 }}
        >
          <textPath href="#stamp-circle" startOffset="0">
            {text}
          </textPath>
        </text>
      </svg>
      <span
        className="font-groovy absolute inset-0 flex items-center justify-center text-[1.7em]"
        aria-hidden="true"
      >
        {centerLabel}
      </span>
    </div>
  );
}
