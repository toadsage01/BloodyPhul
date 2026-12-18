import { NextRequest, NextResponse } from "next/server";
import {
  getSiteData,
  saveSiteData,
  newId,
  type SiteData,
  type Wordplay,
  type Tagline,
  type Comment,
  type ProductRow,
  type Tone,
} from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(getSiteData());
}

type CmsBody =
  | { action: "upsert-wordplay"; item: Partial<Wordplay> }
  | { action: "delete-wordplay"; id: string }
  | { action: "upsert-tagline"; item: Partial<Tagline> }
  | { action: "delete-tagline"; id: string }
  | { action: "upsert-comment"; item: Partial<Comment> }
  | { action: "delete-comment"; id: string }
  | { action: "set-product"; item: ProductRow }
  | { action: "settings"; settings: Partial<SiteData["settings"]> };

const TONES: Tone[] = ["english", "hinglish", "hindi"];

export async function POST(req: NextRequest) {
  // tiny key gate — set BP_ADMIN_KEY in the environment; the admin page asks for it once
  const expected = process.env.BP_ADMIN_KEY || "phool-admin";
  if ((req.headers.get("x-admin-key") ?? "") !== expected) {
    return NextResponse.json({ ok: false, error: "Wrong admin key" }, { status: 401 });
  }

  let body: CmsBody;
  try {
    body = (await req.json()) as CmsBody;
  } catch {
    return NextResponse.json({ ok: false, error: "Bad JSON" }, { status: 400 });
  }

  const data = getSiteData();

  switch (body.action) {
    case "upsert-wordplay": {
      const it = body.item;
      const text = (it.text ?? "").trim();
      if (!text) {
        return NextResponse.json({ ok: false, error: "Text needed" }, { status: 400 });
      }
      const tone: Tone = TONES.includes(it.tone as Tone) ? (it.tone as Tone) : "hinglish";
      if (it.id && data.wordplays.some((w) => w.id === it.id)) {
        data.wordplays = data.wordplays.map((w) =>
          w.id === it.id ? { ...w, text, tone, active: it.active ?? w.active } : w,
        );
      } else {
        data.wordplays = [
          { id: newId(), text, tone, active: it.active ?? true },
          ...data.wordplays,
        ];
      }
      break;
    }
    case "delete-wordplay": {
      data.wordplays = data.wordplays.filter((w) => w.id !== body.id);
      break;
    }
    case "upsert-tagline": {
      const it = body.item;
      const text = (it.text ?? "").trim();
      if (!text) {
        return NextResponse.json({ ok: false, error: "Text needed" }, { status: 400 });
      }
      if (it.id && data.taglines.some((t) => t.id === it.id)) {
        data.taglines = data.taglines.map((t) =>
          t.id === it.id
            ? { ...t, text, gardenId: it.gardenId ?? t.gardenId, active: it.active ?? t.active }
            : t,
        );
      } else {
        data.taglines = [
          { id: newId(), gardenId: it.gardenId ?? null, text, active: it.active ?? true },
          ...data.taglines,
        ];
      }
      break;
    }
    case "delete-tagline": {
      data.taglines = data.taglines.filter((t) => t.id !== body.id);
      break;
    }
    case "upsert-comment": {
      const it = body.item;
      const text = (it.text ?? "").trim();
      const name = (it.name ?? "").trim();
      if (!text || !name) {
        return NextResponse.json({ ok: false, error: "Name and text needed" }, { status: 400 });
      }
      if (it.id && data.comments.some((c) => c.id === it.id)) {
        data.comments = data.comments.map((c) =>
          c.id === it.id
            ? {
                ...c,
                name,
                text,
                gardenId: it.gardenId ?? c.gardenId,
                active: it.active ?? c.active,
              }
            : c,
        );
      } else {
        data.comments = [
          {
            id: newId(),
            name,
            text,
            gardenId: it.gardenId ?? null,
            active: it.active ?? true,
          },
          ...data.comments,
        ];
      }
      break;
    }
    case "delete-comment": {
      data.comments = data.comments.filter((c) => c.id !== body.id);
      break;
    }
    case "set-product": {
      const it = body.item;
      if (!it.id) {
        return NextResponse.json({ ok: false, error: "id needed" }, { status: 400 });
      }
      const price = Number.isFinite(it.price) ? Math.max(0, Math.round(it.price)) : 0;
      data.products[it.id] = { id: it.id, price, active: it.active !== false };
      break;
    }
    case "settings": {
      data.settings = { ...data.settings, ...body.settings };
      break;
    }
    default:
      return NextResponse.json({ ok: false, error: "Unknown action" }, { status: 400 });
  }

  saveSiteData(data);
  return NextResponse.json({ ok: true, data });
}
