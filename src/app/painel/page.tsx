import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ProgressRing } from "@/components/ProgressRing";

export const dynamic = "force-dynamic";

export default async function PainelPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/entrar");
  const [total, reads, bookmarks, notes] = await Promise.all([
    prisma.item.count(),
    prisma.readItem.findMany({ where: { userId: session.user.id }, include: { item: { select: { number: true } } } }),
    prisma.bookmark.count({ where: { userId: session.user.id } }),
    prisma.note.count({ where: { userId: session.user.id } }),
  ]);
  const readNumbers = new Set(reads.map((read) => read.item.number));
  const next = await prisma.item.findFirst({ where: { number: { notIn: Array.from(readNumbers) } }, orderBy: { number: "asc" }, select: { number: true, canonicalTitle: true, authorSection: true } });
  return <div className="space-y-8">
    <div><h1 className="font-serif text-2xl font-bold">Painel de leitura</h1><p className="mt-1 text-sm text-stone-500">Acompanhe seu percurso pelos 200 itens canônicos.</p></div>
    <section className="grid gap-4 sm:grid-cols-3">
      <div className="card flex items-center gap-4 p-5"><ProgressRing value={readNumbers.size} total={total} label="lidos" /><p><span className="label-caps">Progresso</span><span className="block font-serif text-2xl font-bold">{readNumbers.size}/{total}</span></p></div>
      <Link href="/painel/favoritos" className="card p-5"><p className="label-caps">Marcadores</p><p className="mt-2 font-serif text-2xl font-bold">{bookmarks}</p></Link>
      <Link href="/painel/notas" className="card p-5"><p className="label-caps">Notas</p><p className="mt-2 font-serif text-2xl font-bold">{notes}</p></Link>
    </section>
    {next && <Link href={`/itens/${next.number}`} className="card block p-6"><p className="label-caps">Continue de onde parou</p><p className="mt-2 text-sm text-stone-500">{next.number} · {next.authorSection}</p><p className="font-serif text-xl font-semibold">{next.canonicalTitle}</p></Link>}
  </div>;
}
