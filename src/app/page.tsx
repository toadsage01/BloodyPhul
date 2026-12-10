import { getSiteData } from "@/lib/store";
import { GARDENS } from "@/lib/gardens";
import GardenExperience from "@/components/GardenExperience";

export const dynamic = "force-dynamic";

export default function Home() {
  const data = getSiteData();
  const wordplays = data.wordplays.filter((w) => w.active).map((w) => w.text);
  const taglines = Object.fromEntries(
    GARDENS.map((g) => {
      const t = data.taglines.find((x) => x.active && x.gardenId === g.id);
      return [g.id, t?.text ?? g.wordplay];
    }),
  );
  const prices = Object.fromEntries(
    GARDENS.map((g) => [g.id, data.products[g.id]?.price ?? g.price]),
  );
  const activeMap = Object.fromEntries(
    GARDENS.map((g) => [g.id, data.products[g.id]?.active !== false]),
  );
  const comments = data.comments
    .filter((c) => c.active)
    .map((c) => ({ name: c.name, text: c.text, gardenId: c.gardenId }));

  return (
    <main>
      <GardenExperience
        wordplays={wordplays}
        taglines={taglines}
        prices={prices}
        activeMap={activeMap}
        comments={comments}
        settings={{
          whatsapp: data.settings.whatsapp,
          instagram: data.settings.instagram,
          announcement: data.settings.announcement,
        }}
      />
    </main>
  );
}
