export default function Loading() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <div className="h-12 w-12 animate-pulse rounded-full bg-stone-200 dark:bg-stone-800" />
        <div className="space-y-2">
          <div className="h-6 w-48 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
          <div className="h-3 w-64 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="card h-32 animate-pulse" />
        ))}
      </div>
      <div className="card h-24 animate-pulse" />
      <div className="grid gap-3 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="card h-28 animate-pulse" />
        ))}
      </div>
    </div>
  );
}
