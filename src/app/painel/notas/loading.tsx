import { SkeletonNotes } from "@/components/Skeletons";

export default function Loading() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <div className="h-7 w-40 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
          <div className="h-4 w-56 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
        </div>
        <div className="h-9 w-28 animate-pulse rounded-lg bg-stone-200 dark:bg-stone-800" />
      </div>
      <div className="mt-6">
        <SkeletonNotes />
      </div>
    </div>
  );
}
