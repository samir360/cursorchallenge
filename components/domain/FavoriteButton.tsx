"use client";

import { useState, useTransition } from "react";
import { toggleFavorite } from "@/app/actions/favorites";

type FavoriteButtonProps = {
  placeId: number;
  initialFavorited: boolean;
};

export function FavoriteButton({
  placeId,
  initialFavorited,
}: FavoriteButtonProps) {
  const [favorited, setFavorited] = useState(initialFavorited);
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    startTransition(async () => {
      const result = await toggleFavorite(placeId);
      if (!result.error) {
        setFavorited(result.favorited);
      }
    });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isPending}
      className={`flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition ${
        favorited
          ? "border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
          : "border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50"
      } disabled:opacity-50`}
      aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
    >
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill={favorited ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
        />
      </svg>
      {favorited ? "Saved" : "Save"}
    </button>
  );
}
