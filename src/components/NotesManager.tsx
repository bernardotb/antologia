"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { NoteModal, type NoteDraft } from "@/components/NoteModal";
import { EmptyState, SkeletonNotes } from "@/components/Skeletons";
import {
  IconPen,
  IconPencil,
  IconPlus,
  IconSearch,
  IconTrash,
  IconBookOpen,
} from "@/components/icons";
import { useToast } from "@/components/Toast";
import { cn, formatDate } from "@/lib/utils";
import type { NoteDTO } from "@/lib/types";

type Filter = "todas" | "vinculadas" | "gerais";

// Gerenciador completo de notas (CRUD) do painel do leitor.
export function NotesManager({
  itemsForLinking,
}: {
  itemsForLinking: { number: number; title: string; thinker: string }[];
}) {
  const toast = useToast();
  const [notes, setNotes] = useState<NoteDTO[] | null>(null);
  const [query, setQuery] = useState("");
  const [tagFilter, setTagFilter] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>("todas");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<NoteDTO | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/notes");
      if (!res.ok) throw new Error();
      const data = await res.json();
      setNotes(data.notes);
    } catch {
      setNotes([]);
      toast("Não foi possível carregar as notas.", "erro");
    }
  }, [toast]);

  useEffect(() => {
    load();
  }, [load]);

  const allTags = useMemo(() => {
    const s = new Set<string>();
    notes?.forEach((n) => n.tags.forEach((t) => s.add(t)));
    return Array.from(s).sort();
  }, [notes]);

  const filtered = useMemo(() => {
    let list = notes ?? [];
    if (filter === "vinculadas") list = list.filter((n) => n.itemNumber !== null);
    if (filter === "gerais") list = list.filter((n) => n.itemNumber === null);
    if (tagFilter) list = list.filter((n) => n.tags.includes(tagFilter));
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q) ||
          n.tags.some((t) => t.includes(q)),
      );
    }
    return list;
  }, [notes, filter, tagFilter, query]);

  async function save(draft: NoteDraft) {
    setSaving(true);
    const tempId = `temp-${Date.now()}`;
    const prev = notes ?? [];
    const linkedTitle = itemsForLinking.find((i) => i.number === draft.itemNumber);
    const optimistic: NoteDTO = {
      id: editing?.id ?? tempId,
      title: draft.title,
      content: draft.content,
      tags: draft.tags,
      itemId: null,
      itemNumber: draft.itemNumber,
      itemTitle: linkedTitle?.title ?? null,
      thinkerName: linkedTitle?.thinker ?? null,
      createdAt: editing?.createdAt ?? new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    if (!editing) setNotes([optimistic, ...prev]);
    else setNotes(prev.map((n) => (n.id === editing.id ? { ...n, ...optimistic } : n)));
    setOpen(false);

    try {
      if (!editing) {
        const res = await fetch("/api/notes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(draft),
        });
        if (!res.ok) throw new Error();
        const { note } = await res.json();
        setNotes((cur) => cur!.map((n) => (n.id === tempId ? note : n)));
        toast("Nota criada.");
      } else {
        const res = await fetch(`/api/notes/${editing.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(draft),
        });
        if (!res.ok) throw new Error();
        const { note } = await res.json();
        setNotes((cur) => cur!.map((n) => (n.id === editing.id ? note : n)));
        toast("Nota atualizada.");
      }
    } catch {
      setNotes(prev);
      toast("Não foi possível salvar a nota.", "erro");
    } finally {
      setSaving(false);
    }
  }

  async function remove(id: string) {
    const prev = notes ?? [];
    setNotes(prev.filter((n) => n.id !== id));
    setOpen(false);
    try {
      const res = await fetch(`/api/notes/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      toast("Nota excluída.");
    } catch {
      setNotes(prev);
      toast("Não foi possível excluir a nota.", "erro");
    }
  }

  const filterTabs: { key: Filter; label: string }[] = [
    { key: "todas", label: "Todas" },
    { key: "vinculadas", label: "Vinculadas a itens" },
    { key: "gerais", label: "Notas gerais" },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-50">
            Minhas notas
          </h1>
          <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
            {notes
              ? `${notes.length} ${notes.length === 1 ? "nota" : "notas"} · estilo Zettelkasten: uma ideia por nota`
              : "carregando…"}
          </p>
        </div>
        <button
          type="button"
          className="btn-primary"
          onClick={() => {
            setEditing(null);
            setOpen(true);
          }}
        >
          <IconPlus className="h-4 w-4" /> Nova nota
        </button>
      </div>

      <div className="mt-5 flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {filterTabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setFilter(t.key)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition",
                filter === t.key
                  ? "border-claret-600 bg-claret-700 text-white"
                  : "border-stone-300 text-stone-600 hover:border-claret-400 hover:text-claret-700 dark:border-stone-700 dark:text-stone-300 dark:hover:text-claret-300",
              )}
            >
              {t.label}
            </button>
          ))}
          <div className="relative ml-auto w-full sm:w-64">
            <IconSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              className="input pl-9"
              placeholder="Buscar por texto ou #etiqueta…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>
        {allTags.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-semibold text-stone-400">Etiquetas:</span>
            {tagFilter && (
              <button
                type="button"
                onClick={() => setTagFilter(null)}
                className="chip !text-claret-700 dark:!text-claret-300"
              >
                limpar filtro ✕
              </button>
            )}
            {allTags.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTagFilter(tagFilter === t ? null : t)}
                className={cn("chip", tagFilter === t && "!border-claret-500 !text-claret-700 dark:!text-claret-300")}
              >
                #{t}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-6">
        {notes === null ? (
          <SkeletonNotes />
        ) : notes.length === 0 ? (
          <EmptyState
            icon={<IconPen className="h-6 w-6" />}
            title="Seu caderno está vazio"
            description="Crie sua primeira nota: uma ideia por nota, com etiquetas e vínculo opcional a um item da antologia."
            action={
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  setEditing(null);
                  setOpen(true);
                }}
              >
                <IconPlus className="h-4 w-4" /> Criar primeira nota
              </button>
            }
          />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={<IconSearch className="h-6 w-6" />}
            title="Nenhuma nota corresponde ao filtro"
            description="Ajuste a busca, as etiquetas ou a categoria selecionada."
          />
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((n) => (
              <li key={n.id} className="card group flex flex-col gap-2.5 p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-serif text-base font-semibold leading-snug text-stone-900 dark:text-stone-100">
                    {n.title}
                  </h3>
                  <div className="flex shrink-0 gap-0.5 opacity-0 transition group-hover:opacity-100 focus-within:opacity-100">
                    <button
                      type="button"
                      aria-label="Editar nota"
                      onClick={() => {
                        setEditing(n);
                        setOpen(true);
                      }}
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-stone-400 hover:bg-stone-100 hover:text-claret-700 dark:hover:bg-stone-800 dark:hover:text-claret-300"
                    >
                      <IconPencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Excluir nota"
                      onClick={() => remove(n.id)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-stone-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40 dark:hover:text-red-400"
                    >
                      <IconTrash className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <p className="line-clamp-4 whitespace-pre-line text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                  {n.content}
                </p>
                {n.itemNumber && (
                  <Link
                    href={`/itens/${n.itemNumber}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-claret-700 hover:underline dark:text-claret-300"
                  >
                    <IconBookOpen className="h-3.5 w-3.5" />
                    Item {n.itemNumber} — {n.itemTitle}
                  </Link>
                )}
                <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-1 text-[11px] text-stone-400">
                  {n.tags.slice(0, 4).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTagFilter(t)}
                      className="rounded-full bg-stone-100 px-2 py-0.5 font-medium text-stone-500 hover:text-claret-700 dark:bg-stone-800 dark:text-stone-400"
                    >
                      #{t}
                    </button>
                  ))}
                  <span className="ml-auto">{formatDate(n.updatedAt)}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <NoteModal
        open={open}
        note={editing}
        itemsForLinking={itemsForLinking}
        saving={saving}
        onClose={() => setOpen(false)}
        onSave={save}
        onDelete={remove}
      />
    </div>
  );
}
