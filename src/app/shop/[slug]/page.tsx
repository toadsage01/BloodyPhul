import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Masthead from "@/components/Masthead";
import Ticker from "@/components/Ticker";
import SiteFooter from "@/components/SiteFooter";
import Reveal from "@/components/Reveal";
import Stamp from "@/components/Stamp";
import ProductPurchase from "@/components/ProductPurchase";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS, bySlug, related, minPrice, type Product } from "@/lib/products";
import { inr, BRAND } from "@/lib/config";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) return {};
  return {
    title: `${p.name} (${p.hindi}) — handmade, never wilting`,
    description: p.body,
    openGraph: {
      title: `${p.name} — Bloody Phool`,
      description: p.tagline,
      images: [{ url: p.photo, alt: p.alt }],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) notFound();
  const rel = related(p, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${p.name} — ${p.hindi}`,
    description: p.body,
    image: `${BRAND.domain}${p.photo}`,
    brand: { "@type": "Brand", name: "Bloody Phool" },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "INR",
      lowPrice: minPrice(p),
      highPrice: Math.max(...p.variants.map((v) => v.price)),
      offerCount: p.variants.length,
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <main className="grain min-h-screen overflow-x-clip">
      <Masthead />
      <Ticker />

      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-8">
        <nav className="flex flex-wrap gap-2 font-mono text-[9.5px] tracking-[0.2em] text-inksoft">
          <a href="/shop" className="rule hover:text-riso">
            THE SHOP
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-ink">
            n°{p.no} — {p.name.toUpperCase()}
          </span>
        </nav>
      </div>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-8 md:py-14">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.05fr]">
          {/* photo */}
          <Reveal className="relative">
            <div className="tape stamp-border relative border-2 border-ink bg-cream p-3 shadow-[7px_9px_0_rgba(36,30,22,0.16)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.photo}
                alt={p.alt}
                className="block aspect-[4/5] w-full object-cover"
              />
              <div className="mt-3 flex items-baseline justify-between font-mono text-[9.5px] tracking-[0.16em] text-inksoft">
                <span>PLATE {p.no} — {p.botanical.toUpperCase()}</span>
                <span>HAND-BENT</span>
              </div>
            </div>
            <Stamp
              className="absolute -right-6 -top-8 h-28 w-28 text-riso md:-right-10 md:h-32 md:w-32"
              centerLabel="हाथ का बना"
            />
            {p.note && (
              <p className="mt-4 max-w-[420px] font-mono text-[9px] leading-[1.7] tracking-[0.1em] text-inksoft">
                NOTE — {p.note.toUpperCase()}
              </p>
            )}
          </Reveal>

          {/* info */}
          <Reveal delay={100}>
            <p className="font-mono text-[10px] font-bold tracking-[0.28em] text-riso">
              GULDASTA n°{p.no} — {p.badge}
            </p>
            <h1 className="mt-2 font-fraunces text-[clamp(2.4rem,5.4vw,4rem)] leading-[0.98] text-ink">
              {p.name}
            </h1>
            <p className="mt-2 font-groovy text-[2rem] leading-none text-crimson">
              {p.hindi}
            </p>
            <p className="mt-1 font-gur text-[14px] text-inksoft">
              {p.punjabi} · <span className="italic">{p.botanical}</span>
            </p>
            <p className="mt-4 font-serif text-[1.35rem] italic leading-snug text-ink">
              “{p.tagline}”
            </p>
            <p className="mt-1 font-deva text-[15px] text-inksoft">{p.taglineDeva}</p>

            <ProductPurchase p={p} />

            <dl className="mt-8 grid grid-cols-2 gap-px border-2 border-ink/60 bg-ink/10">
              {p.facts.map((f) => (
                <div key={f} className="bg-cream px-3 py-2.5">
                  <dt className="font-mono text-[9px] leading-[1.6] tracking-[0.1em] text-inksoft">
                    {f.toUpperCase()}
                  </dt>
                </div>
              ))}
              <div className="bg-cream px-3 py-2.5">
                <dt className="font-mono text-[9px] leading-[1.6] tracking-[0.1em] text-inksoft">
                  MADE IN UTTARAKHAND · SHIPS IN 3–5 DAYS
                </dt>
              </div>
            </dl>
          </Reveal>
        </div>

        {/* story */}
        <Reveal className="mt-16 border-t-2 border-ink/70 pt-10">
          <p className="font-mono text-[10px] font-bold tracking-[0.28em] text-riso">
            THE FIELD NOTE — इस फूल की कहानी
          </p>
          <div className="cols-2 mt-4 font-serif text-[16px] leading-[1.85] text-inksoft">
            {p.story.map((s, i) => (
              <p key={i} className={i > 0 ? "mt-4" : ""}>
                {s}
              </p>
            ))}
          </div>
          <p className="mt-6 font-gur text-[13.5px] italic text-inksoft">
            ਹਰ ਫੁੱਲ ਦਾ ਆਪਣਾ ਕਿੱਸਾ — every flower carries its own story.
          </p>
        </Reveal>
      </section>

      {/* related */}
      <section className="border-t-2 border-ink/70 bg-paper2">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-8 md:py-20">
          <Reveal className="mb-8">
            <p className="font-mono text-[10px] font-bold tracking-[0.3em] text-riso">
              MORE FROM THE DRAWER — ਹੋਰ ਫੁੱਲ
            </p>
            <h2 className="mt-2 font-fraunces text-[clamp(1.8rem,4vw,2.8rem)] text-ink">
              They also go with this one
            </h2>
          </Reveal>
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {rel.map((r, i) => (
              <Reveal key={r.id} delay={(i % 3) * 80}>
                <ProductCard p={r} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <SiteFooter />
    </main>
  );
}
