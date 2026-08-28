import { SkeletonQuestionGrid } from "@/components/Skeletons";

export default function Loading() {
  return (
    <div>
      <div className="h-8 w-96 max-w-full animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
      <div className="mt-3 h-4 w-full max-w-xl animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
      <div className="mt-8">
        <SkeletonQuestionGrid />
      </div>
    </div>
  );
}
