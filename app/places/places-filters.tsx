"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import type { Category } from "@/lib/types";

type PlacesFiltersProps = {
  categories: Category[];
  currentSearch: string;
  currentCategory: string;
};

export function PlacesFilters({
  categories,
  currentSearch,
  currentCategory,
}: PlacesFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(currentSearch);

  const buildUrl = useCallback(
    (overrides: Record<string, string>) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(overrides).forEach(([key, val]) => {
        if (val) {
          params.set(key, val);
        } else {
          params.delete(key);
        }
      });
      params.delete("page");
      return `/places?${params.toString()}`;
    },
    [searchParams]
  );

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (search !== currentSearch) {
        router.push(buildUrl({ search }));
      }
    }, 400);
    return () => clearTimeout(timeout);
  }, [search, currentSearch, router, buildUrl]);

  return (
    <div className="space-y-4">
      <input
        type="text"
        placeholder="Search places..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 placeholder-zinc-400 shadow-sm transition focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 sm:max-w-md"
      />
      <div className="flex flex-wrap gap-2">
        <a
          href={buildUrl({ category: "" })}
          className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
            !currentCategory
              ? "bg-zinc-900 text-white"
              : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
          }`}
        >
          All
        </a>
        {categories.map((cat) => (
          <a
            key={cat.id}
            href={buildUrl({ category: cat.slug })}
            className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
              currentCategory === cat.slug
                ? "text-white shadow-sm"
                : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
            }`}
            style={
              currentCategory === cat.slug
                ? { backgroundColor: cat.color }
                : undefined
            }
          >
            <span aria-hidden>{cat.icon}</span>
            {cat.name}
          </a>
        ))}
      </div>
    </div>
  );
}
