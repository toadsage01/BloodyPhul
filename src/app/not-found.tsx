import FlowerGlyph from "@/components/FlowerGlyph";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-paper px-6 text-center">
      <div>
        <div className="flex items-center justify-center gap-3">
          <FlowerGlyph type="sunflower" size={44} />
          <span className="font-deva text-[clamp(2.6rem,7vw,4.6rem)] font-bold leading-none text-crimson">
            फूल!
          </span>
          <FlowerGlyph type="jasmine" size={40} />
        </div>
        <p className="mt-4 text-[10px] font-semibold tracking-[0.3em] text-muted uppercase">
          Error 404 — this page wilted
        </p>
        <h1 className="mt-3 font-display text-[clamp(1.8rem,4vw,2.6rem)] font-bold text-ink">
          Nothing grows here.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-[13.5px] leading-relaxed text-muted">
          The page you were looking for got pressed, filed, or handed to a
          doorstep in Chaitra. The gardens, however, are exactly where you left
          them.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-4">
          <a
            href="/"
            className="rounded-full bg-ink px-6 py-3 text-[10px] font-semibold tracking-[0.18em] text-paper uppercase transition-transform hover:-rotate-1"
          >
            Back to the gardens
          </a>
          <a
            href="/shop"
            className="rounded-full border border-ink px-6 py-3 text-[10px] font-semibold tracking-[0.18em] text-ink uppercase hover:bg-cream"
          >
            Shop all ten
          </a>
        </div>
      </div>
    </main>
  );
}
