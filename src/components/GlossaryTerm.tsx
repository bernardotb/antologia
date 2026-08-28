"use client";

import { useState } from "react";

export function GlossaryTerm({
  term,
  definition,
  children,
}: {
  term: string;
  definition: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <span className="group relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="cursor-help border-b border-dashed border-claret-500/80 font-medium text-claret-700 dark:border-claret-400/70 dark:text-claret-300"
      >
        {children}
      </button>
      <span
        className={`${
          open ? "block" : "hidden"
        } group-focus-within:block absolute left-1/2 top-full z-40 mt-2 w-64 -translate-x-1/2 rounded-lg border border-stone-200 bg-white p-3 text-left text-xs font-normal leading-relaxed text-stone-600 shadow-lift group-hover:block dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300`}
      >
        <strong className="font-serif italic text-claret-700 dark:text-claret-300">
          {term}.
        </strong>{" "}
        {definition}
      </span>
    </span>
  );
}
