export default function Loading() {
  return (
    <div>
      <div className="h-7 w-40 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
      <div className="mt-5 flex gap-2">
        <div className="h-8 w-28 animate-pulse rounded-full bg-stone-200 dark:bg-stone-800" />
        <div className="h-8 w-32 animate-pulse rounded-full bg-stone-200 dark:bg-stone-800" />
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="card h-36 animate-pulse" />
        ))}
      </div>
    </div>
  );
}
