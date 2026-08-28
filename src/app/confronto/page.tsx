import { Suspense } from "react";
import type { Metadata } from "next";
import { getItemsLite, getQuestionsWithCounts } from "@/lib/data";
import { CompareBoard } from "@/components/CompareBoard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Modo Confronto",
};

export default async function ConfrontoPage() {
  const [questions, items] = await Promise.all([
    getQuestionsWithCounts(),
    getItemsLite(),
  ]);

  return (
    <Suspense fallback={<div className="h-96 animate-pulse rounded-xl bg-stone-100 dark:bg-stone-900/60" />}>
      <CompareBoard
        questions={questions.map((q) => ({ id: q.id, text: q.text, area: q.area }))}
        items={items}
      />
    </Suspense>
  );
}
