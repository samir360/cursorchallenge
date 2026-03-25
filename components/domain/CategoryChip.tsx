"use client";

import type { Category } from "@/lib/types";

type CategoryChipProps = {
  category: Category;
  active?: boolean;
  onClick?: () => void;
};

export function CategoryChip({
  category,
  active = false,
  onClick,
}: CategoryChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition ${
        active
          ? "text-white shadow-sm"
          : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
      }`}
      style={active ? { backgroundColor: category.color } : undefined}
    >
      <span aria-hidden>{category.icon}</span>
      <span>{category.name}</span>
    </button>
  );
}
