"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { GARDENS } from "@/lib/gardens";
import { inr } from "@/lib/config";
import type { SiteData, Wordplay, Tagline, Comment, Tone } from "@/lib/store";
import FlowerGlyph from "@/components/FlowerGlyph";

type Tab = "wordplays" | "taglines" | "comments" | "bouquets" | "settings";

const TABS: { id: Tab; label: string; deva: string }[] = [
  { id: "wordplays", label: "Wordplay", deva: "तकिया कलाम" },
  { id: "taglines", label: "Tag lines", deva: "पंक्तियाँ" },
  { id: "comments", label: "Comments", deva: "बातें" },
  { id: "bouquets", label: "Bouquets", deva: "गुलदस्ते" },
  { id: "settings", label: "Settings", deva: "सेटिंग" },
];

const TONES: Tone[] = ["hinglish", "english", "hindi"];

export default function AdminPage() {
  const [data, setData] = useState<SiteData | null>(null);
  const [tab, setTab] = useState<Tab>("wordplays");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [adminKey, setAdminKey] = useState<string | null>(null);
  const [keyDraft, setKeyDraft] = useState("");

  useEffect(() => {
    try {
      setAdminKey(localStorage.getItem("bp-admin-key"));
    } catch {
      setAdminKey("");
    }
  }, []);

  const load = useCallback(async () => {
    try {
      const r = await fetch("/api/cms", { cache: "no-store" });
      const j = (await r.json()) as SiteData;
      setData(j);
    } catch {
      setMsg("Could not load the site data.");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const flash = (m: string) => {
    setMsg(m);
    window.setTimeout(() => setMsg(""), 2400);
  };

  const send = useCallback(
    async (body: Record<string, unknown>, okMsg: string) => {
      setBusy(true);
      try {
        const r = await fetch("/api/cms", {
          method: "POST",
          headers: { "content-type": "application/json", "x-admin-key": adminKey ?? "" },
          body: JSON.stringify(body),
        });
        if (r.status === 401) {
          try {
            localStorage.removeItem("bp-admin-key");
          } catch {
            /* noop */
          }
          setAdminKey(null);
          flash("That key was refused — enter it again.");
          return;
        }
        const j = (await r.json()) as { ok: boolean; data?: SiteData; error?: string };
        if (j.ok && j.data) {
          setData(j.data);
          flash(okMsg);
        } else {
          flash(j.error ?? "Something did not save.");
        }
      } catch {
        flash("Network hiccup — try again.");
      } finally {
        setBusy(false);
      }
    },
    [adminKey],
  );

  if (!adminKey) {
    return (
      <main className="grid min-h-screen place-items-center bg-paper">
        <form
          className="w-[min(92vw,380px)] rounded-3xl border border-line bg-white p-8"
          onSubmit={(e) => {
            e.preventDefault();
            const k = keyDraft.trim();
            if (!k) return;
            try {
              localStorage.setItem("bp-admin-key", k);
            } catch {
              /* private mode */
            }
            setAdminKey(k);
          }}
        >
          <FlowerGlyph type="sunflower" size={40} />
          <p className="mt-4 font-display text-[20px] font-extrabold lowercase tracking-tight text-ink">
            the control room
          </p>
          <p className="mt-1 text-[12px] leading-relaxed text-muted">
            Enter the admin key to open the levers. She keeps it in the site
            settings — <span className="font-mono">BP_ADMIN_KEY</span>.
          </p>
          <input
            type="password"
            value={keyDraft}
            onChange={(e) => setKeyDraft(e.target.value)}
            placeholder="admin key"
            autoFocus
            className="mt-5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-[14px] text-ink outline-none focus:border-ink"
          />
          <button
            type="submit"
            className="mt-3 w-full rounded-xl bg-ink px-4 py-3 text-[10px] font-semibold tracking-[0.2em] text-paper uppercase"
          >
            Unlock
          </button>
        </form>
      </main>
    );
  }

  if (!data) {
    return (
      <main className="grid min-h-screen place-items-center bg-paper">
        <div className="flex flex-col items-center gap-4">
          <FlowerGlyph type="sunflower" size={44} />
          <p className="text-[10px] font-semibold tracking-[0.3em] text-muted uppercase">
            Opening the control room…
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-paper pb-24">
      {/* header */}
      <header className="border-b border-line bg-white/70 px-[clamp(18px,4vw,56px)] py-5">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div>
            <p className="flex items-center gap-2 font-display text-[22px] font-extrabold lowercase tracking-tight text-ink">
              bl
              <FlowerGlyph type="sunflower" size={16} />
              dyphul
              <span className="ml-2 rounded-full border border-line px-2.5 py-1 font-mono text-[9px] tracking-[0.2em] text-muted uppercase">
                control room
              </span>
            </p>
            <p className="mt-1 text-[11px] text-muted">
              Wordplay, tag lines, comments, prices — what you set here is what
              the site shows. <span className="font-deva">जो आप लिखेंगी, वही दिखेगा।</span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            {msg && (
              <span className="rounded-full bg-ink px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-paper uppercase">
                {msg}
              </span>
            )}
            <a
              href="/"
              className="rounded-full border border-line bg-white px-4 py-2 text-[10px] font-semibold tracking-[0.16em] text-ink uppercase hover:border-ink"
            >
              View the site
            </a>
          </div>
        </div>
      </header>

      {/* tabs */}
      <nav className="sticky top-0 z-10 border-b border-line bg-paper/90 px-[clamp(18px,4vw,56px)] backdrop-blur">
        <div className="mx-auto flex max-w-6xl gap-1 overflow-x-auto py-3">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`rounded-full px-4 py-2 text-[10px] font-semibold tracking-[0.16em] uppercase transition-colors ${
                tab === t.id
                  ? "bg-ink text-paper"
                  : "text-muted hover:bg-white hover:text-ink"
              }`}
            >
              {t.label}
              <span className="ml-2 font-deva text-[10px] tracking-normal opacity-70">
                {t.deva}
              </span>
            </button>
          ))}
        </div>
      </nav>

      <div className="mx-auto max-w-6xl px-[clamp(18px,4vw,56px)] pt-8">
        {tab === "wordplays" && <WordplayTab data={data} send={send} busy={busy} />}
        {tab === "taglines" && <TaglineTab data={data} send={send} busy={busy} />}
        {tab === "comments" && <CommentsTab data={data} send={send} busy={busy} />}
        {tab === "bouquets" && <BouquetTab data={data} send={send} busy={busy} />}
        {tab === "settings" && <SettingsTab data={data} send={send} busy={busy} />}
      </div>
    </main>
  );
}

/* ------------------------------------------------------------ wordplays */

function WordplayTab({
  data,
  send,
  busy,
}: {
  data: SiteData;
  send: (body: Record<string, unknown>, okMsg: string) => Promise<void>;
  busy: boolean;
}) {
  const [text, setText] = useState("");
  const [tone, setTone] = useState<Tone>("hinglish");

  return (
    <section>
      <div className="rounded-2xl border border-line bg-white p-5">
        <p className="text-[9px] font-semibold tracking-[0.24em] text-muted uppercase">
          New wordplay — ticker mein chalega
        </p>
        <div className="mt-3 flex flex-wrap gap-3">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Phool hai, fool nahi."
            className="admin-input flex-1 min-w-[240px]"
          />
          <select
            value={tone}
            onChange={(e) => setTone(e.target.value as Tone)}
            className="admin-input w-[150px]"
          >
            {TONES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <button
            disabled={busy || !text.trim()}
            onClick={() => {
              send({ action: "upsert-wordplay", item: { text, tone, active: true } }, "Wordplay added");
              setText("");
            }}
            className="admin-btn"
          >
            Add
          </button>
        </div>
      </div>

      <table className="admin-table mt-6">
        <thead>
          <tr>
            <th className="w-[46%]">Wordplay</th>
            <th>Tone</th>
            <th>In use</th>
            <th className="w-[120px]"></th>
          </tr>
        </thead>
        <tbody>
          {data.wordplays.map((w) => (
            <WordplayRow key={w.id} w={w} send={send} busy={busy} />
          ))}
        </tbody>
      </table>
      <p className="mt-4 text-[10.5px] text-muted">
        Active wordplays roll in the ticker on top of the site. Inactive ones
        stay saved for later.
      </p>
    </section>
  );
}

function WordplayRow({
  w,
  send,
  busy,
}: {
  w: Wordplay;
  send: (body: Record<string, unknown>, okMsg: string) => Promise<void>;
  busy: boolean;
}) {
  const [text, setText] = useState(w.text);
  const [tone, setTone] = useState<Tone>(w.tone);
  useEffect(() => setText(w.text), [w.text]);

  return (
    <tr>
      <td>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="admin-input"
        />
      </td>
      <td>
        <select
          value={tone}
          onChange={(e) => setTone(e.target.value as Tone)}
          className="admin-input"
        >
          {TONES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </td>
      <td>
        <button
          onClick={() =>
            send(
              { action: "upsert-wordplay", item: { ...w, active: !w.active } },
              w.active ? "Hidden from the site" : "Now live on the site",
            )
          }
          className={`rounded-full px-3 py-1.5 text-[9px] font-semibold tracking-[0.14em] uppercase ${
            w.active ? "bg-leaf text-white" : "border border-line bg-white text-muted"
          }`}
        >
          {w.active ? "Live" : "Paused"}
        </button>
      </td>
      <td className="text-right">
        <button
          disabled={busy}
          onClick={() =>
            send({ action: "upsert-wordplay", item: { id: w.id, text, tone, active: w.active } }, "Saved")
          }
          className="admin-btn admin-btn-ghost mr-2"
        >
          Save
        </button>
        <button
          disabled={busy}
          onClick={() => send({ action: "delete-wordplay", id: w.id }, "Deleted")}
          className="text-[10px] tracking-[0.1em] text-muted uppercase hover:text-crimson"
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

/* ------------------------------------------------------------- taglines */

function TaglineTab({
  data,
  send,
  busy,
}: {
  data: SiteData;
  send: (body: Record<string, unknown>, okMsg: string) => Promise<void>;
  busy: boolean;
}) {
  return (
    <section>
      <p className="mb-4 max-w-2xl text-[12.5px] leading-relaxed text-muted">
        Tag lines are the one-liners under each garden&apos;s name in the 3D
        scroll. Garden-specific lines override the site-wide ones.{" "}
        <span className="font-deva">हर बाग़ की अपनी बात।</span>
      </p>
      <div className="rounded-2xl border border-line bg-white p-5">
        <p className="text-[9px] font-semibold tracking-[0.24em] text-muted uppercase">
          New site-wide tag line
        </p>
        <div className="mt-3 flex flex-wrap gap-3">
          <input
            id="new-tagline"
            placeholder="Bloom karo, khush raho."
            className="admin-input flex-1 min-w-[240px]"
          />
          <button
            disabled={busy}
            onClick={() => {
              const el = document.getElementById("new-tagline") as HTMLInputElement | null;
              if (!el?.value.trim()) return;
              send(
                { action: "upsert-tagline", item: { text: el.value, gardenId: null, active: true } },
                "Tag line added",
              );
              el.value = "";
            }}
            className="admin-btn"
          >
            Add
          </button>
        </div>
      </div>

      <table className="admin-table mt-6">
        <thead>
          <tr>
            <th className="w-[18%]">Garden</th>
            <th>Tag line</th>
            <th>In use</th>
            <th className="w-[120px]"></th>
          </tr>
        </thead>
        <tbody>
          {data.taglines.map((t) => (
            <TaglineRow key={t.id} t={t} send={send} busy={busy} />
          ))}
        </tbody>
      </table>
    </section>
  );
}

function TaglineRow({
  t,
  send,
  busy,
}: {
  t: Tagline;
  send: (body: Record<string, unknown>, okMsg: string) => Promise<void>;
  busy: boolean;
}) {
  const [text, setText] = useState(t.text);
  const [gardenId, setGardenId] = useState<string | null>(t.gardenId);
  useEffect(() => setText(t.text), [t.text]);

  return (
    <tr>
      <td>
        <select
          value={gardenId ?? ""}
          onChange={(e) => setGardenId(e.target.value || null)}
          className="admin-input"
        >
          <option value="">Site-wide</option>
          {GARDENS.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>
      </td>
      <td>
        <input value={text} onChange={(e) => setText(e.target.value)} className="admin-input" />
      </td>
      <td>
        <button
          onClick={() =>
            send(
              { action: "upsert-tagline", item: { ...t, active: !t.active } },
              t.active ? "Hidden" : "Now live",
            )
          }
          className={`rounded-full px-3 py-1.5 text-[9px] font-semibold tracking-[0.14em] uppercase ${
            t.active ? "bg-leaf text-white" : "border border-line bg-white text-muted"
          }`}
        >
          {t.active ? "Live" : "Paused"}
        </button>
      </td>
      <td className="text-right">
        <button
          disabled={busy}
          onClick={() =>
            send(
              { action: "upsert-tagline", item: { id: t.id, text, gardenId, active: t.active } },
              "Saved",
            )
          }
          className="admin-btn admin-btn-ghost mr-2"
        >
          Save
        </button>
        <button
          disabled={busy}
          onClick={() => send({ action: "delete-tagline", id: t.id }, "Deleted")}
          className="text-[10px] tracking-[0.1em] text-muted uppercase hover:text-crimson"
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

/* ------------------------------------------------------------- comments */

function CommentsTab({
  data,
  send,
  busy,
}: {
  data: SiteData;
  send: (body: Record<string, unknown>, okMsg: string) => Promise<void>;
  busy: boolean;
}) {
  const [name, setName] = useState("");
  const [text, setText] = useState("");

  return (
    <section>
      <div className="rounded-2xl border border-line bg-white p-5">
        <p className="text-[9px] font-semibold tracking-[0.24em] text-muted uppercase">
          New comment — phool talk band
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-[180px_1fr_120px]">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Aisha, Delhi"
            className="admin-input"
          />
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="She watered it for a week before she believed it."
            className="admin-input"
          />
          <button
            disabled={busy || !name.trim() || !text.trim()}
            onClick={() => {
              send(
                { action: "upsert-comment", item: { name, text, gardenId: null, active: true } },
                "Comment added",
              );
              setName("");
              setText("");
            }}
            className="admin-btn"
          >
            Add
          </button>
        </div>
      </div>

      <table className="admin-table mt-6">
        <thead>
          <tr>
            <th className="w-[20%]">Who</th>
            <th>What they said</th>
            <th>In use</th>
            <th className="w-[120px]"></th>
          </tr>
        </thead>
        <tbody>
          {data.comments.map((c) => (
            <CommentRow key={c.id} c={c} send={send} busy={busy} />
          ))}
        </tbody>
      </table>
    </section>
  );
}

function CommentRow({
  c,
  send,
  busy,
}: {
  c: Comment;
  send: (body: Record<string, unknown>, okMsg: string) => Promise<void>;
  busy: boolean;
}) {
  const [name, setName] = useState(c.name);
  const [text, setText] = useState(c.text);
  useEffect(() => {
    setName(c.name);
    setText(c.text);
  }, [c.name, c.text]);

  return (
    <tr>
      <td>
        <input value={name} onChange={(e) => setName(e.target.value)} className="admin-input" />
      </td>
      <td>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={2}
          className="admin-input resize-none"
        />
      </td>
      <td>
        <button
          onClick={() =>
            send(
              { action: "upsert-comment", item: { ...c, active: !c.active } },
              c.active ? "Hidden" : "Now live",
            )
          }
          className={`rounded-full px-3 py-1.5 text-[9px] font-semibold tracking-[0.14em] uppercase ${
            c.active ? "bg-leaf text-white" : "border border-line bg-white text-muted"
          }`}
        >
          {c.active ? "Live" : "Paused"}
        </button>
      </td>
      <td className="text-right">
        <button
          disabled={busy}
          onClick={() =>
            send(
              { action: "upsert-comment", item: { id: c.id, name, text, active: c.active } },
              "Saved",
            )
          }
          className="admin-btn admin-btn-ghost mr-2"
        >
          Save
        </button>
        <button
          disabled={busy}
          onClick={() => send({ action: "delete-comment", id: c.id }, "Deleted")}
          className="text-[10px] tracking-[0.1em] text-muted uppercase hover:text-crimson"
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

/* ------------------------------------------------------------- bouquets */

function BouquetTab({
  data,
  send,
  busy,
}: {
  data: SiteData;
  send: (body: Record<string, unknown>, okMsg: string) => Promise<void>;
  busy: boolean;
}) {
  return (
    <section>
      <p className="mb-4 max-w-2xl text-[12.5px] leading-relaxed text-muted">
        Dummy sample rates for now — set the real ones whenever she decides. The
        price shows on the bouquet card, in the basket and on the WhatsApp
        order. Paused bouquets stop being addable everywhere.
      </p>
      <table className="admin-table">
        <thead>
          <tr>
            <th className="w-[64px]">Photo</th>
            <th>Bouquet</th>
            <th className="w-[140px]">Price (₹)</th>
            <th>On sale</th>
            <th className="w-[90px]"></th>
          </tr>
        </thead>
        <tbody>
          {GARDENS.map((g) => {
            const row = data.products[g.id] ?? { id: g.id, price: g.price, active: true };
            return <BouquetRow key={g.id} g={g} row={row} send={send} busy={busy} />;
          })}
        </tbody>
      </table>
    </section>
  );
}

function BouquetRow({
  g,
  row,
  send,
  busy,
}: {
  g: (typeof GARDENS)[number];
  row: { id: string; price: number; active: boolean };
  send: (body: Record<string, unknown>, okMsg: string) => Promise<void>;
  busy: boolean;
}) {
  const [price, setPrice] = useState(String(row.price));
  useEffect(() => setPrice(String(row.price)), [row.price]);
  const active = useMemo(() => row.active, [row.active]);

  return (
    <tr>
      <td>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={g.photo}
          alt={g.name}
          className="h-12 w-12 rounded-lg border border-line object-cover"
        />
      </td>
      <td>
        <p className="font-display text-[15px] font-semibold text-ink">
          {g.name}
          <span className="ml-2 font-deva text-[12px] font-normal text-muted">{g.hindi}</span>
        </p>
        <p className="text-[10px] text-muted">Garden {g.no} · {g.shape}</p>
      </td>
      <td>
        <input
          value={price}
          inputMode="numeric"
          onChange={(e) => setPrice(e.target.value.replace(/[^0-9]/g, ""))}
          className="admin-input"
        />
        <p className="mt-1 text-[9px] text-muted">{inr(Number(price || 0))}</p>
      </td>
      <td>
        <button
          onClick={() =>
            send(
              {
                action: "set-product",
                item: { id: g.id, price: Number(price || 0), active: !active },
              },
              active ? "Resting — hidden from sale" : "Back on sale",
            )
          }
          className={`rounded-full px-3 py-1.5 text-[9px] font-semibold tracking-[0.14em] uppercase ${
            active ? "bg-leaf text-white" : "border border-line bg-white text-muted"
          }`}
        >
          {active ? "On sale" : "Resting"}
        </button>
      </td>
      <td className="text-right">
        <button
          disabled={busy}
          onClick={() =>
            send(
              {
                action: "set-product",
                item: { id: g.id, price: Number(price || 0), active },
              },
              "Price saved",
            )
          }
          className="admin-btn admin-btn-ghost"
        >
          Save
        </button>
      </td>
    </tr>
  );
}

/* ------------------------------------------------------------- settings */

function SettingsTab({
  data,
  send,
  busy,
}: {
  data: SiteData;
  send: (body: Record<string, unknown>, okMsg: string) => Promise<void>;
  busy: boolean;
}) {
  const [announcement, setAnnouncement] = useState(data.settings.announcement);
  const [whatsapp, setWhatsapp] = useState(data.settings.whatsapp);
  const [instagram, setInstagram] = useState(data.settings.instagram);
  const [checkoutNote, setCheckoutNote] = useState(data.settings.checkoutNote);
  const [cursorDefault, setCursorDefault] = useState(data.settings.cursorDefault);

  useEffect(() => {
    setAnnouncement(data.settings.announcement);
    setWhatsapp(data.settings.whatsapp);
    setInstagram(data.settings.instagram);
    setCheckoutNote(data.settings.checkoutNote);
    setCursorDefault(data.settings.cursorDefault);
  }, [data.settings]);

  return (
    <section className="max-w-2xl">
      <div className="rounded-2xl border border-line bg-white p-6">
        <p className="text-[9px] font-semibold tracking-[0.24em] text-muted uppercase">
          Site settings
        </p>
        <div className="mt-4 grid gap-4">
          <label className="block">
            <span className="text-[10px] font-semibold tracking-[0.14em] text-muted uppercase">
              Announcement (top of the first garden)
            </span>
            <input
              value={announcement}
              onChange={(e) => setAnnouncement(e.target.value)}
              className="admin-input mt-1"
            />
          </label>
          <label className="block">
            <span className="text-[10px] font-semibold tracking-[0.14em] text-muted uppercase">
              WhatsApp number (digits only, with country code)
            </span>
            <input
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value.replace(/[^0-9]/g, ""))}
              className="admin-input mt-1"
            />
          </label>
          <label className="block">
            <span className="text-[10px] font-semibold tracking-[0.14em] text-muted uppercase">
              Instagram handle
            </span>
            <input
              value={instagram}
              onChange={(e) => setInstagram(e.target.value.replace("@", ""))}
              className="admin-input mt-1"
            />
          </label>
          <label className="block">
            <span className="text-[10px] font-semibold tracking-[0.14em] text-muted uppercase">
              Checkout note
            </span>
            <input
              value={checkoutNote}
              onChange={(e) => setCheckoutNote(e.target.value)}
              className="admin-input mt-1"
            />
          </label>
          <label className="block">
            <span className="text-[10px] font-semibold tracking-[0.14em] text-muted uppercase">
              Default cursor flower
            </span>
            <select
              value={cursorDefault}
              onChange={(e) => setCursorDefault(e.target.value as typeof cursorDefault)}
              className="admin-input mt-1"
            >
              <option value="sunflower">Sunflower</option>
              <option value="jasmine">Jasmine</option>
              <option value="lily">Lily</option>
            </select>
          </label>
        </div>
        <button
          disabled={busy}
          onClick={() =>
            send(
              {
                action: "settings",
                settings: { announcement, whatsapp, instagram, checkoutNote, cursorDefault },
              },
              "Settings saved",
            )
          }
          className="admin-btn mt-5"
        >
          Save settings
        </button>
        <p className="mt-3 text-[10px] leading-relaxed text-muted">
          Placeholder number right now — until the official WhatsApp number is
          set, orders open a chat with 910000000000.
        </p>
      </div>
    </section>
  );
}
