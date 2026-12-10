"use client";

import FlowerGlyph from "./FlowerGlyph";

type PublicComment = { name: string; text: string; gardenId: string | null };

export default function CommentsBand({ comments }: { comments: PublicComment[] }) {
  if (!comments.length) return null;
  return (
    <section className="phool-talk" aria-label="What people say">
      <div className="mx-auto max-w-6xl">
        <p className="text-[10px] font-semibold tracking-[0.3em] text-muted uppercase">
          Phool talk — गुलशन की बात
        </p>
        <h2 className="mt-2 font-display text-[clamp(1.8rem,4.4vw,3rem)] font-bold leading-tight text-ink">
          What they say after the bouquet
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {comments.map((c, i) => (
            <figure key={i} className="rounded-2xl border border-line bg-white/70 p-6">
              <div className="flex items-center gap-2">
                <FlowerGlyph type={i % 2 ? "jasmine" : "sunflower"} size={22} />
                <figcaption className="text-[10px] font-semibold tracking-[0.18em] text-muted uppercase">
                  {c.name}
                </figcaption>
              </div>
              <blockquote className="mt-3 text-[14px] leading-relaxed text-ink">
                “{c.text}”
              </blockquote>
            </figure>
          ))}
        </div>
        <p className="mt-6 text-[10px] tracking-[0.14em] text-muted">
          REAL WORDS FROM REAL THRESHOLDS · MORE IN THE ADMIN
        </p>
      </div>
    </section>
  );
}
