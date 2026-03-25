"use client";

import type { Category } from "@/lib/types";

export type MapFiltersProps = {
  categories: Category[];
  selected: string[];
  onToggle: (slug: string) => void;
};

export function MapFilters({ categories, selected, onToggle }: MapFiltersProps) {
  const isAll = selected.length === 0;

  return (
    <div className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <button
        type="button"
        onClick={() => onToggle("")}
        className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
          isAll
            ? "bg-zinc-900 text-white"
            : "bg-zinc-100 text-zinc-800 hover:bg-zinc-200"
        }`}
      >
        All
      </button>
      {categories.map((category) => {
        const active = selected.includes(category.slug);
        return (
          <button
            key={category.id}
            type="button"
            onClick={() => onToggle(category.slug)}
            className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
              active
                ? "text-white shadow-sm"
                : "bg-zinc-100 text-zinc-800 hover:bg-zinc-200"
            }`}
            style={active ? { backgroundColor: category.color } : undefined}
          >
            <span aria-hidden>{category.icon}</span>
            <span>{category.name}</span>
          </button>
        );
      })}
    </div>
  );
}
