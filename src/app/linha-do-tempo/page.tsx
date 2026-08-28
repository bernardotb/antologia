import type { Metadata } from "next";
import { auth } from "@/lib/auth";
import { getItemsByPeriod, getReadNumbers } from "@/lib/data";
import { ItemCard } from "@/components/ItemCard";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Linha do tempo" };

export default async function TimelinePage() {
  const [items, session] = await Promise.all([getItemsByPeriod(), auth()]);
  const reads = session?.user?.id ? await getReadNumbers(session.user.id) : new Set<number>();
  return <div>
    <h1 className="font-serif text-2xl font-bold">Linha do tempo</h1>
    <p className="mt-1 max-w-2xl text-sm text-stone-500">Os 200 itens canônicos da antologia em ordem numérica. Os metadados vêm da obra; a síntese editorial aparece somente quando já existe e permanece não auditada.</p>
    <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => <ItemCard key={item.number} item={item} read={reads.has(item.number)} />)}
    </div>
  </div>;
}
