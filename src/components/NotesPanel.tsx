"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { NoteModal, type NoteDraft } from "@/components/NoteModal";
import { EmptyState, SkeletonNotes } from "@/components/Skeletons";
import { IconPen, IconPencil, IconPlus } from "@/components/icons";
import { useToast } from "@/components/Toast";
import { formatDate } from "@/lib/utils";
import type { NoteDTO } from "@/lib/types";

// Painel de notas anexadas a um item específico (página do item).
export function NotesPanel({
  itemNumber,
  itemTitle,
}: {
  itemNumber: number;
  itemTitle: string;
}) {
  const { data: session, status } = useSession();
  const toast = useToast();
  const [notes, setNotes] = useState<NoteDTO[] | null>(null);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<NoteDTO | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/notes?item=${itemNumber}`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      setNotes(data.notes);
    } catch {
      setNotes([]);
    }
  }, [itemNumber]);

  useEffect(() => {
    if (status === "authenticated") load();
  }, [status, load]);

  if (status === "unauthenticated") {
    return (
      <section className="mt-10">
        <div className="flex items-center gap-2">
          <IconPen className="h-5 w-5 text-claret-600 dark:text-claret-400" />
          <h2 className="font-serif text-xl font-semibold text-stone-900 dark:text-stone-100">
            Minhas notas sobre este item
          </h2>
        </div>
        <div className="card mt-4 p-6 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
          <a href="/entrar" className="link-accent">
            Entre na sua conta
          </a>{" "}
          para registrar reflexões pessoais (estilo Zettelkasten) diretamente
          neste item.
        </div>
      </section>
    );
  }

  async function save(draft: NoteDraft) {
    setSaving(true);
    // criação otimista
    const tempId = `temp-${Date.now()}`;
    const optimistic: NoteDTO = {
      id: tempId,
      title: draft.title,
      content: draft.content,
      tags: draft.tags,
      itemId: null,
      itemNumber,
      itemTitle,
      thinkerName: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const prev = notes ?? [];
    if (!editing) setNotes([optimistic, ...prev]);
    else
      setNotes(
        prev.map((n) =>
          n.id === editing.id
            ? { ...n, title: draft.title, content: draft.content, tags: draft.tags }
            : n,
        ),
      );
    setOpen(false);

    try {
      if (!editing) {
        const res = await fetch("/api/notes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...draft, itemNumber }),
        });
        if (!res.ok) throw new Error();
        const { note } = await res.json();
        setNotes((cur) => cur!.map((n) => (n.id === tempId ? note : n)));
        toast("Nota criada.");
      } else {
        const res = await fetch(`/api/notes/${editing.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...draft, itemNumber }),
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

  return (
    <section className="mt-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <IconPen className="h-5 w-5 text-claret-600 dark:text-claret-400" />
          <h2 className="font-serif text-xl font-semibold text-stone-900 dark:text-stone-100">
            Minhas notas sobre este item
          </h2>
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

      <div className="mt-4">
        {notes === null ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <SkeletonNotes />
          </div>
        ) : notes.length === 0 ? (
          <EmptyState
            icon={<IconPen className="h-6 w-6" />}
            title="Nenhuma nota ainda neste item"
            description="Registre sua primeira reflexão — uma ideia por nota, citando outros itens por número."
          />
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2">
            {notes.map((n) => (
              <li key={n.id} className="card flex flex-col gap-2.5 p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-serif text-base font-semibold leading-snug text-stone-900 dark:text-stone-100">
                    {n.title}
                  </h3>
                  <button
                    type="button"
                    aria-label="Editar nota"
                    onClick={() => {
                      setEditing(n);
                      setOpen(true);
                    }}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-stone-400 transition hover:bg-stone-100 hover:text-claret-700 dark:hover:bg-stone-800 dark:hover:text-claret-300"
                  >
                    <IconPencil className="h-4 w-4" />
                  </button>
                </div>
                <p className="whitespace-pre-line text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                  {n.content}
                </p>
                <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-1 text-[11px] text-stone-400">
                  {n.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-stone-100 px-2 py-0.5 font-medium text-stone-500 dark:bg-stone-800 dark:text-stone-400"
                    >
                      #{t}
                    </span>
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
        fixedItem={{ number: itemNumber, title: itemTitle }}
        saving={saving}
        onClose={() => setOpen(false)}
        onSave={save}
        onDelete={remove}
      />
    </section>
  );
}
