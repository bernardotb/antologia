"use client";

import { useEffect, useState } from "react";
import { IconX, IconPlus, IconTrash } from "@/components/icons";
import type { NoteDTO } from "@/lib/types";

export type NoteDraft = {
  title: string;
  content: string;
  tags: string[];
  itemNumber: number | null;
};

export function NoteModal({
  open,
  note,
  fixedItem,
  itemsForLinking,
  saving,
  error,
  onClose,
  onSave,
  onDelete,
}: {
  open: boolean;
  note: NoteDTO | null; // null = criação
  fixedItem?: { number: number; title: string } | null;
  itemsForLinking?: { number: number; title: string; thinker: string }[];
  saving?: boolean;
  error?: string | null;
  onClose: () => void;
  onSave: (draft: NoteDraft) => void;
  onDelete?: (id: string) => void;
}) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [itemNumber, setItemNumber] = useState<number | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (open) {
      setTitle(note?.title ?? "");
      setContent(note?.content ?? "");
      setTags(note?.tags ?? []);
      setTagInput("");
      setItemNumber(note?.itemNumber ?? fixedItem?.number ?? null);
      setConfirmDelete(false);
    }
  }, [open, note, fixedItem]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  function addTag() {
    const t = tagInput.trim().replace(/^#/, "").toLowerCase();
    if (t && !tags.includes(t) && tags.length < 8) setTags([...tags, t]);
    setTagInput("");
  }

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center">
      <div
        className="absolute inset-0 bg-stone-950/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={note ? "Editar nota" : "Nova nota"}
        className="animate-fade-up relative z-10 flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-t-2xl border border-stone-200 bg-white shadow-lift dark:border-stone-700 dark:bg-stone-900 sm:rounded-2xl"
      >
        <div className="flex items-center justify-between border-b border-stone-200 px-5 py-3.5 dark:border-stone-800">
          <h2 className="font-serif text-lg font-semibold text-stone-900 dark:text-stone-100">
            {note ? "Editar nota" : "Nova nota"}
          </h2>
          <button
            type="button"
            aria-label="Fechar"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800"
          >
            <IconX className="h-5 w-5" />
          </button>
        </div>

        <form
          className="flex flex-1 flex-col gap-4 overflow-y-auto px-5 py-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (!title.trim()) return;
            onSave({ title: title.trim(), content, tags, itemNumber });
          }}
        >
          <div>
            <label htmlFor="nota-titulo" className="label-caps">
              Título
            </label>
            <input
              id="nota-titulo"
              className="input mt-1.5"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex.: A caverna hoje"
              maxLength={140}
              required
              autoFocus
            />
          </div>

          <div>
            <label htmlFor="nota-conteudo" className="label-caps">
              Reflexão
            </label>
            <textarea
              id="nota-conteudo"
              className="input mt-1.5 min-h-[160px] resize-y"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Uma ideia por nota; cite os itens por número (ex.: Item 12) para poder criar links…"
            />
          </div>

          <div>
            <label htmlFor="nota-tag" className="label-caps">
              Etiquetas
            </label>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5 rounded-lg border border-stone-300 bg-white p-2 focus-within:border-claret-500 focus-within:ring-2 focus-within:ring-claret-500/25 dark:border-stone-700 dark:bg-stone-900">
              {tags.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1 rounded-full bg-claret-50 px-2.5 py-0.5 text-xs font-medium text-claret-700 dark:bg-claret-950/60 dark:text-claret-300"
                >
                  #{t}
                  <button
                    type="button"
                    aria-label={`Remover etiqueta ${t}`}
                    onClick={() => setTags(tags.filter((x) => x !== t))}
                    className="text-claret-400 hover:text-claret-700 dark:hover:text-claret-200"
                  >
                    <IconX className="h-3 w-3" />
                  </button>
                </span>
              ))}
              <input
                id="nota-tag"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === ",") {
                    e.preventDefault();
                    addTag();
                  }
                }}
                onBlur={addTag}
                placeholder="digite e Enter…"
                className="min-w-[120px] flex-1 bg-transparent px-1 py-0.5 text-sm outline-none placeholder:text-stone-400"
              />
            </div>
          </div>

          <div>
            <span className="label-caps">Vincular a um item</span>
            {fixedItem ? (
              <p className="mt-1.5 rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-sm text-stone-600 dark:border-stone-700 dark:bg-stone-800/60 dark:text-stone-300">
                Item {fixedItem.number} — {fixedItem.title}
              </p>
            ) : (
              <select
                className="input mt-1.5"
                value={itemNumber ?? ""}
                onChange={(e) =>
                  setItemNumber(e.target.value ? Number(e.target.value) : null)
                }
              >
                <option value="">Nota geral (sem item vinculado)</option>
                {itemsForLinking?.map((i) => (
                  <option key={i.number} value={i.number}>
                    Item {i.number} — {i.title} ({i.thinker})
                  </option>
                ))}
              </select>
            )}
          </div>

          {error && (
            <p className="rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/40 dark:text-red-300">
              {error}
            </p>
          )}

          <div className="flex items-center gap-2 border-t border-stone-200 pt-4 dark:border-stone-800">
            {note && onDelete && (
              <button
                type="button"
                onClick={() => {
                  if (confirmDelete) onDelete(note.id);
                  else setConfirmDelete(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
              >
                <IconTrash className="h-4 w-4" />
                {confirmDelete ? "Confirmar exclusão?" : "Excluir"}
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="ml-auto btn-secondary"
            >
              Cancelar
            </button>
            <button type="submit" disabled={saving || !title.trim()} className="btn-primary">
              {saving ? "Salvando…" : "Salvar nota"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
