"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { EmptyState } from "@/components/Skeletons";
import { IconBookmark, IconBookmarkFilled, IconLightbulb, IconArrowRight, IconX } from "@/components/icons";
import { useToast } from "@/components/Toast";
import { cn } from "@/lib/utils";
import type { BookmarkDTO } from "@/lib/types";

type Tab = "favorito" | "refletir";

// Lista de marcadores ("Favoritos" e "Para refletir") com remoção otimista.
export function BookmarksManager() {
  const toast = useToast();
  const [tab, setTab] = useState<Tab>("favorito");
  const [list, setList] = useState<BookmarkDTO[] | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/bookmarks");
      if (!res.ok) throw new Error();
      const data = await res.json();
      setList(data.bookmarks);
    } catch {
      setList([]);
      toast("Não foi possível carregar os marcadores.", "erro");
    }
  }, [toast]);

  useEffect(() => {
    load();
  }, [load]);

  async function remove(b: BookmarkDTO) {
    const prev = list ?? [];
    setList(prev.filter((x) => x.id !== b.id)); // otimista
    try {
      const res = await fetch("/api/bookmarks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemNumber: b.item.number, type: b.type }),
      });
      if (!res.ok) throw new Error();
      toast(`Item ${b.item.number} removido dos marcadores.`);
    } catch {
      setList(prev);
      toast("Não foi possível remover. Tente novamente.", "erro");
    }
  }

  const filtered = (list ?? []).filter((b) => b.type === tab);

  return (
    <div>
      <h1 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-50">
        Marcadores
      </h1>
      <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
        Guarde os itens que você ama (<strong>Favoritos</strong>) e os que
        pedem uma segunda leitura (<strong>Para refletir</strong>).
      </p>

      <div className="mt-5 flex gap-2">
        {(
          [
            { key: "favorito", label: "Favoritos", icon: IconBookmarkFilled },
            { key: "refletir", label: "Para refletir", icon: IconLightbulb },
          ] as const
        ).map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold transition",
              tab === key
                ? "border-claret-600 bg-claret-700 text-white"
                : "border-stone-300 text-stone-600 hover:border-claret-400 hover:text-claret-700 dark:border-stone-700 dark:text-stone-300 dark:hover:text-claret-300",
            )}
          >
            <Icon className="h-3.5 w-3.5" /> {label}
            {list && (
              <span className={cn("rounded-full px-1.5 text-[10px]", tab === key ? "bg-white/20" : "bg-stone-100 dark:bg-stone-800")}>
                {list.filter((b) => b.type === key).length}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {list === null ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="card h-32 animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={tab === "favorito" ? <IconBookmark className="h-6 w-6" /> : <IconLightbulb className="h-6 w-6" />}
            title={tab === "favorito" ? "Nenhum favorito ainda" : "Nada na fila de reflexão"}
            description={
              tab === "favorito"
                ? "Durante a leitura, toque em “Favoritar” para guardar os itens que quiser revisititar."
                : "Use “Para refletir” para sinalizar itens que pedem uma segunda leitura mais demorada."
            }
            action={
              <Link href="/linha-do-tempo" className="btn-primary">
                Explorar a linha do tempo
              </Link>
            }
          />
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((b) => (
              <li key={b.id} className="card group relative flex flex-col gap-2 p-5">
                <div className="flex items-start justify-between gap-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-claret-300 bg-claret-50 font-serif text-xs font-bold text-claret-700 dark:border-claret-600/60 dark:bg-claret-950/40 dark:text-claret-300">
                    {b.item.number}
                  </span>
                  <button
                    type="button"
                    aria-label="Remover marcador"
                    onClick={() => remove(b)}
                    className="flex h-7 w-7 items-center justify-center rounded-lg text-stone-400 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40 dark:hover:text-red-400"
                  >
                    <IconX className="h-4 w-4" />
                  </button>
                </div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400">
                  {b.item.thinker.name}
                </p>
                <Link
                  href={`/itens/${b.item.number}`}
                  className="font-serif text-base font-semibold leading-snug text-stone-900 decoration-claret-300 hover:underline hover:underline-offset-4 dark:text-stone-100"
                >
                  {b.item.title}
                </Link>
                <Link
                  href={`/itens/${b.item.number}`}
                  className="mt-auto inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-claret-700 hover:underline dark:text-claret-300"
                >
                  Ver item completo <IconArrowRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
