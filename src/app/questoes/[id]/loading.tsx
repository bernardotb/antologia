import { SkeletonGrid } from "@/components/Skeletons";

export default function Loading() {
  return (
    <div>
      <div className="h-3 w-40 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
      <div className="mt-4 h-10 w-full max-w-lg animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
      <div className="mt-3 h-4 w-72 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
      <div className="mt-8">
        <SkeletonGrid count={6} />
      </div>
    </div>
  );
}
