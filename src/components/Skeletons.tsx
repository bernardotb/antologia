import { cn } from "@/lib/utils";

export function SkeletonCard() {
  return (
    <div className="card flex flex-col gap-3 p-5">
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 animate-pulse rounded-full bg-stone-200 dark:bg-stone-800" />
        <div className="h-3 w-28 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
      </div>
      <div className="h-5 w-3/4 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
      <div className="h-3 w-full animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
      <div className="h-3 w-5/6 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
      <div className="mt-2 flex gap-2">
        <div className="h-6 w-24 animate-pulse rounded-full bg-stone-200 dark:bg-stone-800" />
        <div className="h-6 w-20 animate-pulse rounded-full bg-stone-200 dark:bg-stone-800" />
      </div>
    </div>
  );
}

export function SkeletonGrid({ count = 6, className }: { count?: number; className?: string }) {
  return (
    <div className={cn("grid gap-4 sm:grid-cols-2 xl:grid-cols-3", className)}>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

export function SkeletonText({ lines = 3 }: { lines?: number }) {
  return (
    <div className="space-y-2.5">
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="h-3.5 animate-pulse rounded bg-stone-200 dark:bg-stone-800"
          style={{ width: `${95 - (i % 3) * 12}%` }}
        />
      ))}
    </div>
  );
}

export function SkeletonItemPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <div className="h-3 w-32 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
        <div className="h-9 w-2/3 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
        <div className="h-4 w-64 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
      </div>
      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <div className="card p-6"><SkeletonText lines={3} /></div>
          <div className="card p-6"><SkeletonText lines={3} /></div>
          <div className="card p-6"><SkeletonText lines={4} /></div>
        </div>
        <div className="space-y-4">
          <div className="card h-28 animate-pulse" />
          <div className="card h-40 animate-pulse" />
          <div className="card h-32 animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonQuestionGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className="card h-32 animate-pulse p-5" />
      ))}
    </div>
  );
}

export function SkeletonNotes() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="card flex flex-col gap-3 p-5">
          <div className="h-4 w-2/3 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
          <div className="h-3 w-full animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
          <div className="h-3 w-5/6 animate-pulse rounded bg-stone-200 dark:bg-stone-800" />
          <div className="mt-2 flex gap-2">
            <div className="h-5 w-16 animate-pulse rounded-full bg-stone-200 dark:bg-stone-800" />
            <div className="h-5 w-14 animate-pulse rounded-full bg-stone-200 dark:bg-stone-800" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="card flex flex-col items-center gap-3 px-6 py-14 text-center">
      {icon && (
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-claret-50 text-claret-600 dark:bg-claret-950/50 dark:text-claret-400">
          {icon}
        </span>
      )}
      <h3 className="font-serif text-xl font-semibold text-stone-800 dark:text-stone-100">
        {title}
      </h3>
      {description && (
        <p className="max-w-md text-sm leading-relaxed text-stone-500 dark:text-stone-400">
          {description}
        </p>
      )}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
