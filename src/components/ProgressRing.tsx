export function ProgressRing({
  value,
  total,
  label,
  size = 110,
}: {
  value: number;
  total: number;
  label: string;
  size?: number;
}) {
  const pct = total > 0 ? Math.min(value / total, 1) : 0;
  const r = 44;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 100 100" className="-rotate-90">
        <circle
          cx="50" cy="50" r={r}
          fill="none" strokeWidth="9"
          className="stroke-stone-200 dark:stroke-stone-800"
        />
        <circle
          cx="50" cy="50" r={r}
          fill="none" strokeWidth="9" strokeLinecap="round"
          className="stroke-claret-600 dark:stroke-claret-400"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
          style={{ transition: "stroke-dashoffset 0.6s ease" }}
        />
      </svg>
      <span className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-serif text-xl font-bold text-stone-900 dark:text-stone-50">
          {Math.round(pct * 100)}%
        </span>
        <span className="text-[10px] uppercase tracking-wider text-stone-400">{label}</span>
      </span>
    </div>
  );
}
