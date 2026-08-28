"use client";

import { useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import {
  IconBookmark,
  IconBookmarkFilled,
  IconLightbulb,
  IconCheck,
} from "@/components/icons";
import { useToast } from "@/components/Toast";
import { cn } from "@/lib/utils";

export type ItemState = { favorito: boolean; refletir: boolean; lido: boolean };

function ToggleButton({
  active,
  onClick,
  iconActive,
  iconIdle,
  label,
  activeClass,
}: {
  active: boolean;
  onClick: () => void;
  iconActive: React.ReactNode;
  iconIdle: React.ReactNode;
  label: string;
  activeClass: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-claret-500",
        active
          ? activeClass
          : "border-stone-300 bg-white text-stone-600 hover:border-claret-400 hover:text-claret-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300 dark:hover:border-claret-500 dark:hover:text-claret-300",
      )}
    >
      {active ? iconActive : iconIdle}
      {label}
    </button>
  );
}

export function ItemActions({
  itemNumber,
  initial,
}: {
  itemNumber: number;
  initial: ItemState;
}) {
  const { data: session, status } = useSession();
  const toast = useToast();
  const [state, setState] = useState<ItemState>(initial);

  if (status === "unauthenticated") {
    return (
      <div className="card p-5">
        <p className="label-caps">Meu espaço</p>
        <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
          Entre na sua conta para favoritar este item, marcá-lo como lido e
          anexar notas pessoais.
        </p>
        <div className="mt-4 flex gap-2">
          <Link href="/entrar" className="btn-primary flex-1">
            Entrar
          </Link>
          <Link href="/cadastrar" className="btn-secondary flex-1">
            Criar conta
          </Link>
        </div>
      </div>
    );
  }

  async function toggle(kind: keyof ItemState) {
    const prev = state;
    const next = { ...state, [kind]: !state[kind] };
    setState(next); // atualização otimista
    try {
      const url = kind === "lido" ? "/api/progress" : "/api/bookmarks";
      const body =
        kind === "lido"
          ? { itemNumber }
          : { itemNumber, type: kind };
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error();
    } catch {
      setState(prev); // reverte em caso de falha
      toast("Não foi possível salvar. Tente novamente.", "erro");
    }
  }

  return (
    <div className="card p-5">
      <p className="label-caps">Meu espaço</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <ToggleButton
          active={state.favorito}
          onClick={() => toggle("favorito")}
          iconActive={<IconBookmarkFilled className="h-4 w-4" />}
          iconIdle={<IconBookmark className="h-4 w-4" />}
          label={state.favorito ? "Nos favoritos" : "Favoritar"}
          activeClass="border-claret-600 bg-claret-700 text-white hover:bg-claret-800"
        />
        <ToggleButton
          active={state.refletir}
          onClick={() => toggle("refletir")}
          iconActive={<IconLightbulb className="h-4 w-4" />}
          iconIdle={<IconLightbulb className="h-4 w-4" />}
          label={state.refletir ? "Para refletir ✓" : "Para refletir"}
          activeClass="border-amber-500 bg-amber-500 text-white hover:bg-amber-600"
        />
        <ToggleButton
          active={state.lido}
          onClick={() => toggle("lido")}
          iconActive={<IconCheck className="h-4 w-4" />}
          iconIdle={<IconCheck className="h-4 w-4" />}
          label={state.lido ? "Lido" : "Marcar como lido"}
          activeClass="border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700"
        />
      </div>
    </div>
  );
}
