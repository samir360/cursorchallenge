"use client";

import { useState } from "react";

type StarRatingSize = "sm" | "md" | "lg";

const sizeClasses: Record<StarRatingSize, string> = {
  sm: "h-4 w-4",
  md: "h-5 w-5",
  lg: "h-6 w-6",
};

function StarIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
    </svg>
  );
}

function clampRating(n: number) {
  return Math.min(5, Math.max(0, n));
}

export type StarRatingProps = {
  rating: number;
  size?: StarRatingSize;
  interactive?: boolean;
  onChange?: (rating: number) => void;
};

export function StarRating({
  rating,
  size = "md",
  interactive = false,
  onChange,
}: StarRatingProps) {
  const [hoverValue, setHoverValue] = useState<number | null>(null);
  const dim = sizeClasses[size];

  const displayForInteractive = hoverValue ?? clampRating(rating);
  const displayStatic = Math.round(clampRating(rating) * 2) / 2;

  if (interactive) {
    return (
      <div
        className="inline-flex items-center gap-0.5"
        role="group"
        aria-label="Rating"
        onMouseLeave={() => setHoverValue(null)}
      >
        {[1, 2, 3, 4, 5].map((i) => {
          const filled = displayForInteractive >= i;
          return (
            <button
              key={i}
              type="button"
              className={`rounded p-0.5 transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                filled ? "text-amber-400" : "text-zinc-200"
              }`}
              onMouseEnter={() => setHoverValue(i)}
              onClick={() => onChange?.(i)}
              aria-label={`${i} stars`}
            >
              <StarIcon className={dim} />
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      className="inline-flex items-center gap-0.5"
      aria-label={`${displayStatic} of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((i) => {
        const full = displayStatic >= i;
        const half = !full && displayStatic >= i - 0.5;
        return (
          <span key={i} className={`relative inline-block ${dim}`}>
            <StarIcon className={`${dim} text-zinc-200`} />
            {full ? (
              <span className="absolute inset-0 overflow-hidden">
                <StarIcon className={`${dim} text-amber-400`} />
              </span>
            ) : half ? (
              <span className="absolute inset-0 w-1/2 overflow-hidden">
                <StarIcon className={`${dim} text-amber-400`} />
              </span>
            ) : null}
          </span>
        );
      })}
    </div>
  );
}
