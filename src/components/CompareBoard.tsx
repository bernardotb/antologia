"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  IconColumns,
  IconSwap,
  IconX,
  IconArrowRight,
  IconSearch,
} from "@/components/icons";
import { cn } from "@/lib/utils";

type ILite = {
  number: number;
  title: string;
  problem: string | null;
  thesis: string | null;
  thinker: string;
  dates: string;
  questions: number[];
};

type Preset = { label: string; q: number; a: number; b: number; note: string };

const PRESETS: Preset[] = [
  {
    label: "Heráclito × Parmênides",
    q: 3,
    a: 5,
    b: 11,
    note: "O devir contra o ser imutável",
  },
  {
    label: "Epicuro × Sêneca",
    q: 18,
    a: 45,
    b: 47,
    note: "Pleasure e impassibilidade: duas terapias da alma",
  },
  {
    label: "Platão × Aristóteles",
    q: 13,
    a: 29,
    b: 40,
    note: "O corpo: prisão da alma ou corpo vivificado",
  },
  {
    label: "Erasmo × Lutero",
    q: 21,
    a: 61,
    b: 62,
    note: "Livre-arbítrio contra arbítrio cativo",
  },
];

function Slot({
  item,
  label,
  onClear,
}: {
  item: ILite | null;
  label: string;
  onClear: () => void;
}) {
  if (!item) {
    return (
      <div className="card flex min-h-[120px] flex-col items-center justify-center gap-2 border-dashed p-5 text-center">
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-dashed border-stone-300 text-xs font-bold text-stone-400 dark:border-stone-600">
          {label}
        </span>
        <p className="text-sm text-stone-400 dark:text-stone-500">
          Selecione um item abaixo
        </p>
      </div>
    );
  }
  return (
    <div className="card animate-fade-up flex min-h-[120px] flex-col gap-1.5 border-claret-300 p-5 dark:border-claret-600/50">
      <div className="flex items-start justify-between gap-2">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-claret-700 font-serif text-xs font-bold text-white dark:bg-claret-600">
          {item.number}
        </span>
        <button
          type="button"
          onClick={onClear}
          aria-label={`Limpar ${label}`}
          className="flex h-7 w-7 items-center justify-center rounded-lg text-stone-400 hover:bg-stone-100 hover:text-red-600 dark:hover:bg-stone-800"
        >
          <IconX className="h-4 w-4" />
        </button>
      </div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400">
        {item.thinker}
      </p>
      <h3 className="font-serif text-lg font-semibold leading-snug text-stone-900 dark:text-stone-100">
        {item.title}
      </h3>
    </div>
  );
}

export function CompareBoard({
  questions,
  items,
}: {
  questions: { id: number; text: string; area: string }[];
  items: ILite[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [q, setQ] = useState<number | null>(null);
  const [a, setA] = useState<number | null>(null);
  const [b, setB] = useState<number | null>(null);
  const [ready, setReady] = useState(false);

  // inicialização a partir da URL (?q=&a=&b=)
  useEffect(() => {
    const qp = searchParams.get("q");
    const ap = searchParams.get("a");
    const bp = searchParams.get("b");
    setQ(qp && !Number.isNaN(+qp) ? +qp : null);
    setA(ap && !Number.isNaN(+ap) ? +ap : null);
    setB(bp && !Number.isNaN(+bp) ? +bp : null);
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // mantém a URL compartilhável
  useEffect(() => {
    if (!ready) return;
    const params = new URLSearchParams();
    if (q) params.set("q", String(q));
    if (a) params.set("a", String(a));
    if (b) params.set("b", String(b));
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [ready, q, a, b, pathname, router]);

  const candidates = useMemo(
    () => (q ? items.filter((i) => i.questions.includes(q)) : items),
    [q, items],
  );

  const itemA = useMemo(() => items.find((i) => i.number === a) ?? null, [items, a]);
  const itemB = useMemo(() => items.find((i) => i.number === b) ?? null, [items, b]);

  function pick(n: number) {
    if (a === n) return setA(null);
    if (b === n) return setB(null);
    if (!a) return setA(n);
    if (!b) return setB(n);
    setB(n);
  }

  const both = itemA && itemB;

  return (
    <div>
      <div className="flex items-center gap-2">
        <IconColumns className="h-5 w-5 text-claret-600 dark:text-claret-400" />
        <h1 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-50">
          Modo Confronto
        </h1>
      </div>
      <p className="mt-1 max-w-2xl text-sm leading-relaxed text-stone-500 dark:text-stone-400">
        Escolha uma questão fundamental e confronte dois pensadores lado a lado
        — problema contra problema, tese contra tese.
      </p>

      {/* Presets */}
      {!both && (
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-stone-400">
            Duelos clássicos:
          </span>
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              title={p.note}
              onClick={() => {
                setQ(p.q);
                setA(p.a);
                setB(p.b);
              }}
              className="chip !px-3 !py-1"
            >
              {p.label}
            </button>
          ))}
        </div>
      )}

      {/* Seleção de questão */}
      <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_320px]">
        <div>
          <label htmlFor="confronto-questao" className="label-caps">
            1 · Escolha a questão
          </label>
          <select
            id="confronto-questao"
            className="input mt-1.5"
            value={q ?? ""}
            onChange={(e) => {
              setQ(e.target.value ? Number(e.target.value) : null);
              setA(null);
              setB(null);
            }}
          >
            <option value="">Todas as questões (qualquer par de itens)</option>
            {questions.map((question) => (
              <option key={question.id} value={question.id}>
                {String(question.id).padStart(2, "0")} · {question.text}
              </option>
            ))}
          </select>

          <p className="label-caps mt-5">
            2 · Selecione os dois itens
            {q ? ` (${candidates.length} itens tratam desta questão)` : ` (${items.length} itens)`}
          </p>
          <div className="mt-2 flex max-h-64 flex-wrap gap-1.5 overflow-y-auto rounded-xl border border-stone-200 bg-white p-3 dark:border-stone-800 dark:bg-stone-900/60">
            {candidates.length === 0 && (
              <p className="px-1 py-2 text-sm text-stone-400">
                Nenhum item trata desta questão.
              </p>
            )}
            {candidates.map((i) => {
              const isA = a === i.number;
              const isB = b === i.number;
              return (
                <button
                  key={i.number}
                  type="button"
                  onClick={() => pick(i.number)}
                  className={cn(
                    "inline-flex max-w-full items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition",
                    isA
                      ? "border-claret-700 bg-claret-700 text-white"
                      : isB
                        ? "border-stone-900 bg-stone-900 text-white dark:border-stone-100 dark:bg-stone-100 dark:text-stone-900"
                        : "border-stone-200 bg-stone-50 text-stone-600 hover:border-claret-400 hover:text-claret-700 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300 dark:hover:text-claret-300",
                  )}
                >
                  <span className="font-serif font-bold">{i.number}</span>
                  <span className="truncate">{i.thinker} · {i.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Slots A/B */}
        <div>
          <div className="flex items-center justify-between">
            <p className="label-caps">3 · O confronto</p>
            {(a || b) && (
              <button
                type="button"
                onClick={() => {
                  setA(null);
                  setB(null);
                }}
                className="text-xs font-semibold text-stone-400 hover:text-red-600"
              >
                limpar
              </button>
            )}
          </div>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <Slot item={itemA} label="A" onClear={() => setA(null)} />
            <Slot item={itemB} label="B" onClear={() => setB(null)} />
          </div>
          {both && (
            <button
              type="button"
              onClick={() => {
                setA(b);
                setB(a);
              }}
              className="btn-secondary mt-3 w-full"
            >
              <IconSwap className="h-4 w-4" /> Trocar lados
            </button>
          )}
        </div>
      </div>

      {/* Comparação */}
      <div className="mt-8">
        {both ? (
          <div className="animate-fade-up grid gap-6 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch">
            {([["A", itemA], ["B", itemB]] as const).map(([side, item]) => (
              <div key={side} className="contents">
                <article className="card h-full p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-claret-700 font-serif text-sm font-bold text-white dark:bg-claret-600">
                      {item!.number}
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400">
                        {item!.thinker}{" "}
                        <span className="font-normal normal-case tracking-normal text-stone-400">
                          ({item!.dates})
                        </span>
                      </p>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-claret-600 dark:text-claret-400">
                        Posição {side}
                      </p>
                    </div>
                  </div>
                  <h2 className="mt-3 font-serif text-xl font-bold leading-snug text-stone-900 dark:text-stone-50">
                    {item!.title}
                  </h2>
                  <div className="mt-5">
                    <p className="label-caps">O problema</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                      {item!.problem ?? "Conteúdo analítico ainda não auditado."}
                    </p>
                  </div>
                  <div className="mt-4">
                    <p className="label-caps">A tese</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                      {item!.thesis ?? "Conteúdo analítico ainda não auditado."}
                    </p>
                  </div>
                  <Link
                    href={`/itens/${item!.number}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-claret-700 hover:underline dark:text-claret-300"
                  >
                    Ver item completo <IconArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </article>
                {side === "A" && (
                  <div className="hidden items-center justify-center lg:flex">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-claret-700 font-serif text-base font-bold text-white shadow-lift dark:bg-claret-600">
                      vs
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="card flex flex-col items-center gap-3 border-dashed px-6 py-12 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-claret-50 text-claret-600 dark:bg-claret-950/50 dark:text-claret-400">
              <IconSearch className="h-6 w-6" />
            </span>
            <h3 className="font-serif text-xl font-semibold text-stone-800 dark:text-stone-100">
              {a || b ? "Escolha o segundo item" : "Nenhum confronto montado"}
            </h3>
            <p className="max-w-md text-sm leading-relaxed text-stone-500 dark:text-stone-400">
              {a || b
                ? "Clique em outro item da lista para preencher o segundo lado da disputa."
                : "Comece por um duelo clássico acima, ou filtre por uma questão e escolha dois pensadores."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
