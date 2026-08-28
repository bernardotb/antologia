import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { auth } from "@/lib/auth";
import { getQuestionWithItems, getReadNumbers } from "@/lib/data";
import { ItemCard } from "@/components/ItemCard";
import { EmptyState } from "@/components/Skeletons";
import { IconColumns, IconGrid } from "@/components/icons";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const q = await getQuestionWithItems(parseInt(params.id, 10));
  return { title: q?.text ?? "Questão" };
}

export default async function QuestionPage({ params }: { params: { id: string } }) {
  const id = parseInt(params.id, 10);
  if (Number.isNaN(id) || id < 1 || id > 30) notFound();

  const question = await getQuestionWithItems(id);
  if (!question) notFound();

  const session = await auth();
  const readNumbers = session?.user?.id
    ? await getReadNumbers(session.user.id)
    : new Set<number>();

  return (
    <div>
      <Link
        href="/questoes"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-400 hover:text-claret-600 dark:hover:text-claret-300"
      >
        ← voltar às 30 questões
      </Link>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-claret-700 dark:text-claret-400">
            Questão {String(question.id).padStart(2, "0")} · {question.area}
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold leading-tight text-stone-900 dark:text-stone-50">
            “{question.text}”
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-stone-500 dark:text-stone-400">
            {question.items.length}{" "}
            {question.items.length === 1 ? "item aborda" : "itens abordam"} esta
            questão — do pré-socrático ao reformador.
          </p>
        </div>
        {question.items.length >= 2 && (
          <Link href={`/confronto?q=${question.id}`} className="btn-primary">
            <IconColumns className="h-4 w-4" /> Confrontar respostas
          </Link>
        )}
      </div>

      <div className="mt-8">
        {question.items.length === 0 ? (
          <EmptyState
            icon={<IconGrid className="h-6 w-6" />}
            title="Nenhum item semeado para esta questão"
            description="Ainda não há conteúdo editorial auditado vinculando esta questão aos itens canônicos."
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {question.items.map((item) => (
              <ItemCard key={item.number} item={item} read={readNumbers.has(item.number)} showQuestions={false} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
