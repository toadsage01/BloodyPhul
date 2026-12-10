import Masthead from "@/components/Masthead";
import Ticker from "@/components/Ticker";
import SiteFooter from "@/components/SiteFooter";
import { Flower } from "@/components/Flower";

export default function NotFound() {
  return (
    <main className="grain min-h-screen overflow-x-clip">
      <Masthead />
      <Ticker />
      <section className="mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-8 md:py-28">
        <div className="flex items-center gap-4">
          <Flower className="h-14 w-14 text-sunflower" />
          <span className="font-groovy text-[clamp(3rem,9vw,6rem)] leading-none text-crimson">
            फूल!
          </span>
          <Flower className="h-14 w-14 text-lilac" />
        </div>
        <p className="mt-4 font-mono text-[10px] font-bold tracking-[0.3em] text-riso">
          ERROR 404 — THE PAGE WILTED
        </p>
        <h1 className="mt-4 font-fraunces text-[clamp(1.9rem,4.4vw,3rem)] leading-tight text-ink">
          This page dropped a petal.
        </h1>
        <p className="mt-3 max-w-md font-serif text-[15px] leading-[1.8] text-inksoft">
          Whatever was here has been pressed, filed, or given to a threshold in
          Chaitra. The guldasta, however, is exactly where you left it.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-4">
          <a
            href="/shop"
            className="stamp-border bg-ink px-6 py-3 font-mono text-[11px] font-bold tracking-[0.2em] text-paper transition-transform hover:-rotate-1"
          >
            BACK TO THE GULDASTA →
          </a>
          <a
            href="/"
            className="rule font-mono text-[11px] font-bold tracking-[0.2em] text-ink transition-colors hover:text-riso"
          >
            HOME
          </a>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
