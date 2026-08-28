import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { auth } from "@/lib/auth";
import { getInitialItemState, getItemFull, getNeighbor } from "@/lib/data";
import { renderWithGlossary } from "@/lib/glossary-render";
import { ItemActions } from "@/components/ItemActions";
import { NotesPanel } from "@/components/NotesPanel";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: { numero: string } }): Promise<Metadata> {
  const item = await getItemFull(Number(params.numero));
  return { title: item ? `Item ${item.number} — ${item.authorSection}: ${item.title}` : "Item" };
}

export default async function ItemPage({ params }: { params: { numero: string } }) {
  const number = Number(params.numero);
  if (!Number.isInteger(number)) notFound();
  const item = await getItemFull(number);
  if (!item) notFound();
  const session = await auth();
  const initial = session?.user?.id ? await getInitialItemState(session.user.id, number) : { favorito: false, refletir: false, lido: false };
  const [prev, next] = await Promise.all([getNeighbor(number - 1), getNeighbor(number + 1)]);
  const editorialAvailable = Boolean(item.editorialProblem || item.editorialThesis || item.editorialExcerpt);

  return <article>
    <Link href="/linha-do-tempo" className="text-xs font-semibold text-stone-400 hover:text-claret-600">← Linha do tempo</Link>
    <header className="mt-4">
      <p className="label-caps">Fonte canônica · item {item.number}</p>
      <h1 className="mt-2 font-serif text-3xl font-bold text-stone-900 dark:text-stone-50">{item.authorSection}: {item.title}</h1>
      <p className="mt-2 text-sm text-stone-500">Antologia Ilustrada de Filosofia, Ubaldo Nicola · p. {item.bookPage} (PDF p. {item.pdfPage})</p>
    </header>
    <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_300px]">
      <div className="space-y-4">
        {editorialAvailable ? <section className="space-y-4">
          <p className="label-caps">Síntese editorial legada · ainda não auditada</p>
          {item.displayTitle && <p className="text-sm text-stone-500">Título editorial anterior: {item.displayTitle}</p>}
          {item.editorialProblem && <section className="card p-6"><p className="label-caps">O problema</p><p className="mt-2 leading-relaxed">{renderWithGlossary(item.editorialProblem, item.concepts)}</p></section>}
          {item.editorialThesis && <section className="card border-l-4 border-l-claret-600 p-6"><p className="label-caps">A tese</p><p className="mt-2 font-serif text-lg leading-relaxed">{renderWithGlossary(item.editorialThesis, item.concepts)}</p></section>}
          {item.editorialExcerpt && <figure className="rounded-xl bg-claret-50 p-6 dark:bg-claret-950/25"><blockquote className="font-serif text-lg italic">“{renderWithGlossary(item.editorialExcerpt, item.concepts)}”</blockquote><figcaption className="mt-3 text-xs text-stone-500">{item.editorialExcerptSource}</figcaption></figure>}
        </section> : <section className="card border-dashed p-6"><p className="label-caps">Conteúdo analítico</p><p className="mt-2 text-sm text-stone-600 dark:text-stone-400">Conteúdo analítico ainda não auditado. Este item exibe somente os metadados canônicos da obra.</p></section>}
        <nav className="flex justify-between border-t border-stone-200 pt-5 text-sm dark:border-stone-800">
          {prev ? <Link href={`/itens/${prev.number}`} className="link-accent">← {prev.number}. {prev.title}</Link> : <span />}
          {next ? <Link href={`/itens/${next.number}`} className="link-accent">{next.number}. {next.title} →</Link> : <span />}
        </nav>
      </div>
      <aside className="space-y-4">
        <div className="card p-5"><p className="label-caps">Leitura pessoal</p><div className="mt-3"><ItemActions itemNumber={item.number} initial={initial} /></div></div>
        {item.thinker && <div className="card p-5"><p className="label-caps">Contexto editorial legado</p><p className="mt-2 font-serif font-semibold">{item.thinker.name}</p><p className="text-xs text-stone-500">{item.thinker.dates}</p></div>}
      </aside>
    </div>
    <NotesPanel itemNumber={item.number} itemTitle={item.title} />
  </article>;
}
