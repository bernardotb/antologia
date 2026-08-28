export default function Loading() {
  return (
    <div className="space-y-6">
      <div className="h-8 w-56 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
      <div className="h-4 w-full max-w-xl animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
      <div className="h-10 w-full max-w-md animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
      <div className="h-48 w-full animate-pulse rounded-xl bg-stone-100 dark:bg-stone-900/60" />
      <div className="h-40 w-full animate-pulse rounded-xl bg-stone-100 dark:bg-stone-900/60" />
    </div>
  );
}
