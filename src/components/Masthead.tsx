import { FlowerLogo } from "./Flower";

/** Field-notes top bar + big masthead + newspaper dateline. */
export default function Masthead() {
  return (
    <header className="relative z-10">
      {/* field-notes top bar */}
      <div className="flex items-center justify-between gap-4 border-b border-ink/25 px-4 py-2.5 font-mono text-[10px] tracking-[0.22em] text-inksoft sm:px-8 md:text-[11px]">
        <nav className="hidden gap-5 sm:flex" aria-label="primary">
          <a href="#guldasta" className="rule hover:text-ink">
            GULDASTA
          </a>
          <a href="#phooldei" className="rule hover:text-ink">
            फूलदेई
          </a>
          <a href="#craft" className="rule hover:text-ink">
            CRAFT
          </a>
          <a href="#order" className="rule hover:text-ink">
            ORDER
          </a>
        </nav>
        <span className="sm:hidden font-bold">BL✿✿DY फूल</span>
        <span className="hidden items-center gap-2 md:flex" aria-hidden="true">
          N
          <svg viewBox="0 0 90 10" className="h-2.5 w-16 text-inksoft">
            <line x1="0" y1="5" x2="90" y2="5" stroke="currentColor" strokeWidth="1" />
            <polygon points="90,5 82,2 82,8" fill="currentColor" />
          </svg>
          E
        </span>
        <span className="text-right leading-tight">
          EST. CHAITRA · UTTARAKHAND · INDIA
        </span>
      </div>

      {/* masthead */}
      <div className="relative mx-auto max-w-6xl px-4 pb-6 pt-10 sm:px-8 md:pt-14">
        {/* arc text */}
        <svg
          viewBox="0 0 320 90"
          className="pointer-events-none absolute left-1/2 top-2 h-16 w-64 -translate-x-1/2 text-inksoft md:h-20 md:w-80"
          aria-hidden="true"
        >
          <defs>
            <path id="arc-top" d="M 30,86 A 150,150 0 0 1 290,86" fill="none" />
          </defs>
          <text
            fontSize="12.5"
            letterSpacing="6"
            fill="currentColor"
            style={{ fontFamily: "var(--font-courier), monospace", fontWeight: 700 }}
          >
            <textPath href="#arc-top" startOffset="50%" textAnchor="middle">
              MADE FOR THE PHULS
            </textPath>
          </text>
        </svg>

        <FlowerLogo
          className="mx-auto !text-[clamp(3.4rem,11vw,7.5rem)]"
          tone="var(--color-ink)"
          holeColor="var(--color-paper)"
        />

        {/* dateline */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-y-2 border-ink/70 py-2.5 text-center font-mono text-[10px] tracking-[0.18em] text-inksoft md:text-[11.5px]">
          <span className="font-bold text-riso">अंक №01</span>
          <span aria-hidden="true">✿</span>
          <span>CHAITRA SANKRANTI SPECIAL</span>
          <span aria-hidden="true">✿</span>
          <span className="font-deva">फूल जो मुरझाएँ नहीं EDITION</span>
          <span aria-hidden="true">✿</span>
          <span>RATE: EK MUSKURAHAT</span>
        </div>
      </div>
    </header>
  );
}
