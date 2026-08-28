import Link from "next/link";
import type { ItemCardData } from "@/lib/data";
import { IconCheckCircle } from "@/components/icons";
import { cn } from "@/lib/utils";

export function ItemCard({
  item,
  read = false,
  showQuestions = true,
}: {
  item: ItemCardData;
  read?: boolean;
  showQuestions?: boolean;
}) {
  const extra = item.questions.length > 2 ? item.questions.length - 2 : 0;
  return (
    <Link
      href={`/itens/${item.number}`}
      className="card group relative flex flex-col gap-3 p-5 transition duration-200 hover:-translate-y-0.5 hover:border-claret-300 hover:shadow-lift dark:hover:border-claret-500/60"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-claret-300 bg-claret-50 font-serif text-sm font-bold text-claret-700 dark:border-claret-600/60 dark:bg-claret-950/40 dark:text-claret-300">
          {item.number}
        </span>
        {read && (
          <span
            title="Item lido"
            className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400"
          >
            <IconCheckCircle className="h-3.5 w-3.5" /> Lido
          </span>
        )}
      </div>
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400">
          {item.authorSection}
          {item.thinker && <span className="ml-1 font-normal normal-case tracking-normal text-stone-400 dark:text-stone-500">({item.thinker.dates})</span>}
        </p>
        <h3 className="mt-1 font-serif text-lg font-semibold leading-snug text-stone-900 decoration-claret-300 group-hover:underline group-hover:underline-offset-4 dark:text-stone-100">
          {item.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
          {item.thesis ?? "Conteúdo analítico ainda não auditado."}
        </p>
      </div>
      {showQuestions && item.questions.length > 0 && (
        <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-1">
          {item.questions.slice(0, 2).map((q) => (
            <span
              key={q.id}
              className={cn(
                "inline-flex max-w-full items-center truncate rounded-full bg-stone-100 px-2.5 py-0.5 text-[11px] font-medium text-stone-600 dark:bg-stone-800 dark:text-stone-400",
              )}
            >
              <span className="truncate">{q.text}</span>
            </span>
          ))}
          {extra > 0 && (
            <span className="text-[11px] font-medium text-stone-400">+{extra}</span>
          )}
        </div>
      )}
    </Link>
  );
}
