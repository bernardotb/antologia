import { SkeletonGrid } from "@/components/Skeletons";

export default function Loading() {
  return (
    <div>
      <div className="h-8 w-64 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
      <div className="mt-3 h-4 w-96 max-w-full animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
      <div className="mt-5 flex gap-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-8 w-32 animate-pulse rounded-full bg-stone-200 dark:bg-stone-800" />
        ))}
      </div>
      <div className="mt-8 space-y-8">
        <SkeletonGrid count={6} />
        <SkeletonGrid count={6} />
      </div>
    </div>
  );
}
