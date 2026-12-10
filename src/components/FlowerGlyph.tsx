/** Small flower glyphs used by the cursor, loader, menu and tags. */
export type FlowerType = "sunflower" | "jasmine" | "lily";

export default function FlowerGlyph({
  type = "sunflower",
  size = 34,
  className = "",
}: {
  type?: FlowerType;
  size?: number;
  className?: string;
}) {
  if (type === "jasmine") {
    return (
      <svg
        viewBox="0 0 100 100"
        width={size}
        height={size}
        className={className}
        aria-hidden="true"
      >
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse
            key={a}
            cx="50"
            cy="29"
            rx="12.5"
            ry="22"
            fill="#FDFDF8"
            stroke="#E4E0D0"
            strokeWidth="0.8"
            transform={`rotate(${a} 50 50)`}
          />
        ))}
        <circle cx="50" cy="50" r="10" fill="#E9C24B" />
      </svg>
    );
  }
  if (type === "lily") {
    return (
      <svg
        viewBox="0 0 100 100"
        width={size}
        height={size}
        className={className}
        aria-hidden="true"
      >
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <ellipse
            key={a}
            cx="50"
            cy="26"
            rx="9.5"
            ry="26"
            fill="#FBF6EA"
            stroke="#E7BFC8"
            strokeWidth="1"
            transform={`rotate(${a} 50 50)`}
          />
        ))}
        <circle cx="50" cy="50" r="7.5" fill="#C97C70" />
        <circle cx="50" cy="50" r="3" fill="#F4E3C8" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    >
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <ellipse
          key={a}
          cx="50"
          cy="26"
          rx="13"
          ry="24"
          fill="#E8A01D"
          transform={`rotate(${a} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="15" fill="#4A2A12" />
      {[0, 72, 144, 216, 288].map((a) => (
        <circle
          key={a}
          cx="50"
          cy="43"
          r="2"
          fill="#E8A01D"
          transform={`rotate(${a} 50 50)`}
        />
      ))}
    </svg>
  );
}
