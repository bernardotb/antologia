import type { Metadata } from "next";
import { getItemsLite } from "@/lib/data";
import { NotesManager } from "@/components/NotesManager";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Minhas notas" };

export default async function NotasPage() {
  const items = await getItemsLite();
  return (
    <NotesManager
      itemsForLinking={items.map((i) => ({
        number: i.number,
        title: i.title,
        thinker: i.thinker,
      }))}
    />
  );
}
