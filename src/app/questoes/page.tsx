import Link from "next/link";
import type { Metadata } from "next";
import { getQuestionsWithCounts } from "@/lib/data";
import { IconColumns } from "@/components/icons";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "30 questões fundamentais",
};

const AREA_STYLES: Record<string, string> = {
  Metafísica: "bg-claret-700/10 text-claret-700 dark:bg-claret-500/15 dark:text-claret-300",
  Conhecimento: "bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300",
  Linguagem: "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300",
  Cosmologia: "bg-teal-100 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300",
  Antropologia: "bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300",
  Ética: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300",
  Política: "bg-orange-100 text-orange-800 dark:bg-orange-950/60 dark:text-orange-300",
  Estética: "bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-950/60 dark:text-fuchsia-300",
  Teologia: "bg-violet-100 text-violet-800 dark:bg-violet-950/60 dark:text-violet-300",
};

export default async function QuestionsPage() {
  const questions = await getQuestionsWithCounts();

  return (
    <div>
      <h1 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-50">
        Modo Exploratório · As 30 questões fundamentais
      </h1>
      <p className="mt-1 max-w-2xl text-sm leading-relaxed text-stone-500 dark:text-stone-400">
        A antologia se organiza em torno de grandes perguntas. Escolha uma para
        ver apenas os itens e pensadores que a enfrentam — e compare as
        respostas lado a lado no Modo Confronto.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {questions.map((q) => (
          <Link
            key={q.id}
            href={`/questoes/${q.id}`}
            className="card group relative flex flex-col gap-3 p-5 transition hover:-translate-y-0.5 hover:border-claret-300 hover:shadow-lift dark:hover:border-claret-500/60"
          >
            <div className="flex items-start justify-between">
              <span className="font-serif text-3xl font-bold text-claret-200 transition group-hover:text-claret-400 dark:text-claret-700 dark:group-hover:text-claret-500">
                {String(q.id).padStart(2, "0")}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${AREA_STYLES[q.area] ?? "bg-stone-100 text-stone-600 dark:bg-stone-800 dark:text-stone-300"}`}
              >
                {q.area}
              </span>
            </div>
            <h2 className="mt-auto font-serif text-lg font-semibold leading-snug text-stone-900 group-hover:text-claret-800 dark:text-stone-100 dark:group-hover:text-claret-300">
              {q.text}
            </h2>
            <p className="flex items-center gap-2 text-xs text-stone-400 dark:text-stone-500">
              {q.count} {q.count === 1 ? "item" : "itens"} ·{" "}
              <span className="inline-flex items-center gap-1 font-semibold text-claret-600 opacity-0 transition group-hover:opacity-100 dark:text-claret-400">
                <IconColumns className="h-3.5 w-3.5" /> comparar respostas
              </span>
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
