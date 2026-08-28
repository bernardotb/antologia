"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { IconCheckCircle, IconAlert } from "@/components/icons";
import { cn } from "@/lib/utils";

type ToastType = "ok" | "erro";
type Toast = { id: number; message: string; type: ToastType };

const ToastCtx = createContext<(message: string, type?: ToastType) => void>(() => {});

export function useToast() {
  return useContext(ToastCtx);
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [list, setList] = useState<Toast[]>([]);

  const push = useCallback((message: string, type: ToastType = "ok") => {
    const id = Date.now() + Math.random();
    setList((l) => [...l, { id, message, type }]);
    setTimeout(() => {
      setList((l) => l.filter((t) => t.id !== id));
    }, 3800);
  }, []);

  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="pointer-events-none fixed bottom-4 right-4 z-[100] flex w-[calc(100%-2rem)] max-w-xs flex-col gap-2">
        {list.map((t) => (
          <div
            key={t.id}
            role="status"
            className={cn(
              "animate-fade-up flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm shadow-lift backdrop-blur",
              t.type === "ok"
                ? "border-claret-200 bg-white/95 text-stone-700 dark:border-claret-700 dark:bg-stone-900/95 dark:text-stone-200"
                : "border-red-300 bg-red-50/95 text-red-800 dark:border-red-800 dark:bg-red-950/90 dark:text-red-200",
            )}
          >
            {t.type === "ok" ? (
              <IconCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-claret-600 dark:text-claret-400" />
            ) : (
              <IconAlert className="mt-0.5 h-4 w-4 shrink-0" />
            )}
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}
