"use client";

const ITEMS = [
  { label: "Safe", colorClass: "bg-emerald-500" },
  { label: "Moderate", colorClass: "bg-amber-500" },
  { label: "Dangerous", colorClass: "bg-red-500" },
] as const;

export function SafetyLegend() {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white/95 px-3 py-2 shadow-md backdrop-blur-sm">
      <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
        Safety
      </div>
      <ul className="mt-2 space-y-1.5">
        {ITEMS.map((item) => (
          <li
            key={item.label}
            className="flex items-center gap-2 text-sm text-zinc-800"
          >
            <span
              className={`h-3 w-3 shrink-0 rounded-full ${item.colorClass}`}
              aria-hidden
            />
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
